import { NextRequest, NextResponse } from "next/server";
import {
  buildMessages,
  getDemoAnswer,
  parseDeepSeekFrames,
  validateChatBody,
} from "@/lib/chat-server";

export const maxDuration = 30;

function formatSse(event: string, data: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

function errorJson(status: number, code: string, message: string) {
  return NextResponse.json({ error: { code, message } }, { status });
}

export async function POST(request: NextRequest) {
  let rawBody: string;
  try {
    rawBody = await request.text();
    if (rawBody.length > 32_000) {
      return errorJson(413, "request_too_large", "The request is too large.");
    }
  } catch {
    return errorJson(400, "invalid_json", "The request body could not be read.");
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody || "{}");
  } catch {
    return errorJson(400, "invalid_json", "The request body is not valid JSON.");
  }

  const validation = validateChatBody(parsedBody);
  if (!validation.ok) {
    return errorJson(400, validation.code, validation.message);
  }

  const explicitDemo = String(process.env.DEMO_MODE).toLowerCase() === "true";
  const apiKey = process.env.DEEPSEEK_API_KEY?.trim();
  const isProdVercel = process.env.VERCEL_ENV === "production";
  const useDemo = !apiKey && (explicitDemo || !isProdVercel);

  if (!useDemo && !apiKey) {
    return errorJson(
      503,
      "ai_not_configured",
      "Gabriel's AI connection is not configured yet. The verified profile is still available."
    );
  }

  const upstreamAbort = new AbortController();
  request.signal.addEventListener("abort", () => upstreamAbort.abort(), { once: true });

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(formatSse("status", { state: "thinking", mode: useDemo ? "demo" : "live" }));

      if (useDemo) {
        const words = getDemoAnswer(validation.value.message).split(/(\s+)/);
        for (let i = 0; i < words.length; i += 1) {
          if (request.signal.aborted) break;
          controller.enqueue(formatSse("delta", { text: words[i] }));
          if (i % 5 === 0) {
            await new Promise((resolve) => setTimeout(resolve, 22));
          }
        }
        controller.enqueue(formatSse("done", { finishReason: "stop", mode: "demo" }));
        controller.close();
        return;
      }

      try {
        const upstream = await fetch("https://api.deepseek.com/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            Accept: "text/event-stream",
          },
          body: JSON.stringify({
            model: process.env.DEEPSEEK_MODEL || "deepseek-v4-flash",
            messages: buildMessages(validation.value),
            thinking: { type: "disabled" },
            stream: true,
            max_tokens: 500,
            temperature: 0.35,
          }),
          signal: upstreamAbort.signal,
        });

        if (!upstream.ok || !upstream.body) {
          controller.enqueue(
            formatSse("error", {
              code: "upstream_unavailable",
              message:
                "I couldn't complete that answer. Please retry or explore my verified profile.",
            })
          );
          controller.close();
          return;
        }

        const reader = upstream.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let finishReason = "stop";

        while (true) {
          const { value, done } = await reader.read();
          buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });
          const parsed = parseDeepSeekFrames(buffer);
          buffer = parsed.remainder;

          for (const event of parsed.events) {
            if (event.text) controller.enqueue(formatSse("delta", { text: event.text }));
            if (event.finishReason) finishReason = event.finishReason;
          }

          if (done) break;
        }

        if (buffer.trim()) {
          const parsed = parseDeepSeekFrames(`${buffer}\n\n`);
          for (const event of parsed.events) {
            if (event.text) controller.enqueue(formatSse("delta", { text: event.text }));
            if (event.finishReason) finishReason = event.finishReason;
          }
        }

        controller.enqueue(formatSse("done", { finishReason }));
      } catch {
        if (!request.signal.aborted) {
          controller.enqueue(
            formatSse("error", {
              code: "upstream_unavailable",
              message:
                "I couldn't complete that answer. Please retry or explore my verified profile.",
            })
          );
        }
      } finally {
        controller.close();
      }
    },
  });

  return new NextResponse(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
