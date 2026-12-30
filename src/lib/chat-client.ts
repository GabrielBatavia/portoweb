export type ChatRole = "user" | "assistant";

export type ChatHistoryItem = {
  role: ChatRole;
  content: string;
};

export type ChatStreamEvent =
  | { event: "status"; data: { state?: string } }
  | { event: "delta"; data: { text?: string } }
  | { event: "done"; data: { finishReason?: string; mode?: string } }
  | { event: "error"; data: { code?: string; message?: string } }
  | { event: string; data: Record<string, unknown> };

export class ChatRequestError extends Error {
  status: number;

  constructor(message: string, status = 0) {
    super(message);
    this.name = "ChatRequestError";
    this.status = status;
  }
}

function parseEventFrame(frame: string): ChatStreamEvent | null {
  let event = "message";
  const dataLines: string[] = [];

  for (const line of frame.split(/\r?\n/)) {
    if (line.startsWith("event:")) event = line.slice(6).trim();
    if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
  }

  if (!dataLines.length) return null;
  const rawData = dataLines.join("\n");
  try {
    return { event, data: JSON.parse(rawData) };
  } catch {
    return { event, data: { text: rawData } };
  }
}

export function resolveChatApiBaseUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_CHAT_API_BASE?.trim() ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");
  // Empty string uses same-origin Next.js route `/api/v1/chat`.
  return "";
}

export class ChatClient {
  readonly baseUrl: string;

  constructor(baseUrl = resolveChatApiBaseUrl()) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
  }

  async *stream({
    message,
    history,
    signal,
  }: {
    message: string;
    history: ChatHistoryItem[];
    signal?: AbortSignal;
  }): AsyncGenerator<ChatStreamEvent, void, unknown> {
    const endpoint = this.baseUrl ? `${this.baseUrl}/v1/chat` : "/api/v1/chat";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({ message, history }),
      signal,
    });

    if (!response.ok) {
      let detail =
        "Gabriel's AI assistant is temporarily unavailable. You can still explore the verified profile.";
      try {
        const payload = (await response.json()) as {
          error?: { message?: string };
        };
        if (payload?.error?.message) detail = payload.error.message;
      } catch {
        // Keep safe public fallback when error body is not JSON.
      }
      throw new ChatRequestError(detail, response.status);
    }

    if (!response.body) {
      throw new ChatRequestError("The response stream could not be opened.", 502);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let completed = false;

    try {
      while (true) {
        if (signal?.aborted) {
          throw new DOMException("Aborted", "AbortError");
        }
        const { value, done } = await reader.read();
        if (signal?.aborted) {
          throw new DOMException("Aborted", "AbortError");
        }
        buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });
        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() ?? "";

        for (const frame of frames) {
          const parsed = parseEventFrame(frame);
          if (parsed) yield parsed;
        }

        if (done) {
          completed = true;
          break;
        }
      }

      if (buffer.trim() && !signal?.aborted) {
        const parsed = parseEventFrame(buffer);
        if (parsed) yield parsed;
      }
    } finally {
      if (!completed || signal?.aborted) {
        await reader.cancel().catch(() => {});
      }
      reader.releaseLock();
    }
  }
}
