"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ChatClient,
  ChatRequestError,
  type ChatHistoryItem,
} from "@/lib/chat-client";
import { getDemoAnswer } from "@/lib/verified-qa";

export type ExpressionState =
  | "idle"
  | "greeting"
  | "listening"
  | "thinking"
  | "speaking"
  | "error";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  source?: "live" | "demo" | "profile";
  streaming?: boolean;
  stopped?: boolean;
  isError?: boolean;
  retryQuestion?: string;
};

export type MemoryKey = "profile" | "experience" | "work" | "recognition";

export const SUGGESTED_PROMPTS = [
  "Where are you based and what are you researching at NFU?",
  "Walk me through your Petrokimia Gresik internship.",
  "Tell me about LLMForAutism and your strongest projects.",
] as const;

const SAFE_FALLBACK =
  "I can't reach my AI service right now, but my verified experience is still available in Explore profile.";

export const PORTRAIT_BY_STATE: Record<ExpressionState, string> = {
  idle: "/assets/character/neural-idle.webp",
  greeting: "/assets/character/neural-greeting.webp",
  listening: "/assets/character/neural-greeting.webp",
  thinking: "/assets/character/neural-thinking.webp",
  speaking: "/assets/character/neural-speaking.webp",
  error: "/assets/character/neural-error.webp",
};

export type ChatMode = "unknown" | "live" | "demo" | "unconfigured";

export const LABEL_BY_STATE: Record<ExpressionState, string> = {
  idle: "Ready",
  greeting: "Present",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Responding",
  error: "Reconnect",
};

export const MODE_BADGE_LABEL: Record<Exclude<ChatMode, "unknown">, string> = {
  live: "Live AI",
  demo: "Verified Demo",
  unconfigured: "Profile Guide",
};

type AssistantContextValue = {
  messages: ChatMessage[];
  busy: boolean;
  expression: ExpressionState;
  mode: ChatMode;
  drawerOpen: boolean;
  memoryOpen: MemoryKey | null;
  askInView: boolean;
  heroInView: boolean;
  setAskInView: (visible: boolean) => void;
  setHeroInView: (visible: boolean) => void;
  scrollToAsk: (prefillQuestion?: string) => void;
  openDrawer: (prefillQuestion?: string) => void;
  closeDrawer: () => void;
  openMemory: (key: MemoryKey) => void;
  closeMemory: () => void;
  ask: (question: string) => Promise<void>;
  stop: () => void;
  reset: () => void;
};

const AssistantContext = createContext<AssistantContextValue | null>(null);

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) {
    throw new Error("useAssistant must be used within AssistantProvider");
  }
  return ctx;
}

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const client = useMemo(() => new ChatClient(), []);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [expression, setExpression] = useState<ExpressionState>("greeting");
  const [mode, setMode] = useState<ChatMode>("unknown");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [memoryOpen, setMemoryOpen] = useState<MemoryKey | null>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [askInView, setAskInView] = useState(false);

  const historyRef = useRef<ChatHistoryItem[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const busyRef = useRef(false);
  const modeRef = useRef<ChatMode>("unknown");
  const counterRef = useRef(0);
  const runIdRef = useRef(0);

  modeRef.current = mode;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setExpression((prev) => (prev === "greeting" && !busyRef.current ? "idle" : prev));
    }, 2400);
    return () => window.clearTimeout(timer);
  }, []);

  // Read live vs demo vs unconfigured mode from `/api/health` when using same-origin API.
  useEffect(() => {
    if (client.baseUrl) return;
    let active = true;
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { mode?: string } | null) => {
        if (!active || !payload?.mode) return;
        if (
          payload.mode === "live" ||
          payload.mode === "demo" ||
          payload.mode === "unconfigured"
        ) {
          setMode(payload.mode);
        }
      })
      .catch(() => {
        // Ignore network probe failures; chat calls surface explicit fallbacks.
      });
    return () => {
      active = false;
    };
  }, [client.baseUrl]);

  // Support legacy `?memory=profile|experience|work|recognition` URLs.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("memory");
    if (
      param === "profile" ||
      param === "experience" ||
      param === "work" ||
      param === "recognition"
    ) {
      const timer = window.setTimeout(() => setMemoryOpen(param), 450);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const nextId = (prefix: string) => {
    counterRef.current += 1;
    return `${prefix}-${counterRef.current}`;
  };

  const replyFromVerifiedProfile = useCallback(
    (assistantId: string, question: string) => {
      const verifiedText = getDemoAnswer(question);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                text: verifiedText,
                source: "profile",
                streaming: false,
                isError: false,
                retryQuestion: undefined,
              }
            : m
        )
      );
      historyRef.current = [
        ...historyRef.current,
        { role: "user" as const, content: question },
        { role: "assistant" as const, content: verifiedText },
      ].slice(-8);
      setExpression("idle");
    },
    []
  );

  const ask = useCallback(
    async (rawQuestion: string) => {
      const question = rawQuestion.trim();
      if (!question || busyRef.current) return;

      const userId = nextId("u");
      const assistantId = nextId("a");
      busyRef.current = true;
      setBusy(true);
      setExpression("listening");

      setMessages((prev) => [
        ...prev,
        { id: userId, role: "user", text: question },
        { id: assistantId, role: "assistant", text: "", streaming: true },
      ]);

      const runId = runIdRef.current + 1;
      runIdRef.current = runId;
      const controller = new AbortController();
      abortRef.current = controller;
      let answer = "";
      let answerSource: "live" | "demo" =
        modeRef.current === "demo" ? "demo" : "live";
      let receivedToken = false;

      // When live AI is confirmed unconfigured, respond immediately from the verified profile
      // instead of sending a guaranteed 503 request.
      if (modeRef.current === "unconfigured") {
        window.setTimeout(() => {
          if (runIdRef.current !== runId || controller.signal.aborted) return;
          replyFromVerifiedProfile(assistantId, question);
          if (abortRef.current === controller) abortRef.current = null;
          busyRef.current = false;
          setBusy(false);
        }, 200);
        return;
      }

      const thinkingTimer = window.setTimeout(() => {
        if (runIdRef.current === runId && busyRef.current && !receivedToken) {
          setExpression("thinking");
        }
      }, 180);

      try {
        for await (const event of client.stream({
          message: question,
          history: historyRef.current.slice(-8),
          signal: controller.signal,
        })) {
          if (runIdRef.current !== runId || controller.signal.aborted) {
            throw new DOMException("Aborted", "AbortError");
          }

          if (event.event === "status") {
            const payload = event.data as { state?: string; mode?: string };
            setExpression(payload.state === "thinking" ? "thinking" : "listening");
            if (payload.mode === "live" || payload.mode === "demo") {
              setMode(payload.mode);
              answerSource = payload.mode;
            }
          }

          if (event.event === "done") {
            const payload = event.data as { mode?: string };
            if (payload.mode === "demo") {
              setMode("demo");
              answerSource = "demo";
            }
          }

          if (event.event === "delta") {
            const text = (event.data as { text?: string }).text;
            if (text) {
              if (!receivedToken) {
                receivedToken = true;
                setExpression("speaking");
              }
              answer += text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, text: answer, source: answerSource, streaming: true }
                    : m
                )
              );
            }
          }

          if (event.event === "error") {
            const msg = (event.data as { message?: string }).message;
            throw new Error(msg || SAFE_FALLBACK);
          }
        }

        if (runIdRef.current !== runId || controller.signal.aborted) {
          throw new DOMException("Aborted", "AbortError");
        }

        if (!answer.trim()) throw new Error(SAFE_FALLBACK);

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: answer.trim(),
                  source: answerSource,
                  streaming: false,
                }
              : m
          )
        );
        historyRef.current = [
          ...historyRef.current,
          { role: "user" as const, content: question },
          { role: "assistant" as const, content: answer.trim() },
        ].slice(-8);
        setExpression("idle");
      } catch (err) {
        if (runIdRef.current !== runId) return;
        const isAbort =
          controller.signal.aborted ||
          (err instanceof DOMException && err.name === "AbortError") ||
          (err instanceof Error && err.name === "AbortError");

        // Graceful fallback if the API reports unconfigured (503) before health check settled.
        if (!isAbort && err instanceof ChatRequestError && err.status === 503) {
          setMode("unconfigured");
          replyFromVerifiedProfile(assistantId, question);
          return;
        }

        const errMsg =
          err instanceof Error && err.message ? err.message : SAFE_FALLBACK;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: isAbort
                    ? answer.trim() ||
                      "Response stopped. Ask me something else when you're ready."
                    : errMsg,
                  source: isAbort && answer.trim() ? answerSource : undefined,
                  streaming: false,
                  stopped: isAbort,
                  isError: !isAbort,
                  retryQuestion: !isAbort ? question : undefined,
                }
              : m
          )
        );
        setExpression(isAbort ? "idle" : "error");
      } finally {
        window.clearTimeout(thinkingTimer);
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        if (runIdRef.current === runId) {
          busyRef.current = false;
          setBusy(false);
        }
      }
    },
    [client, replyFromVerifiedProfile]
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const reset = useCallback(() => {
    runIdRef.current += 1;
    abortRef.current?.abort();
    abortRef.current = null;
    busyRef.current = false;
    setBusy(false);
    historyRef.current = [];
    setMessages([]);
    setExpression("idle");
  }, []);

  const scrollToAsk = useCallback(
    (prefillQuestion?: string) => {
      const target = document.getElementById("ask");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => {
          window.dispatchEvent(new CustomEvent("portfolio:focus-chat"));
          if (prefillQuestion && prefillQuestion.trim()) {
            void ask(prefillQuestion);
          }
        }, 420);
      } else {
        setDrawerOpen(true);
        if (prefillQuestion && prefillQuestion.trim()) {
          void ask(prefillQuestion);
        }
      }
    },
    [ask]
  );

  const openDrawer = useCallback(
    (prefillQuestion?: string) => {
      setDrawerOpen(true);
      if (prefillQuestion && prefillQuestion.trim()) {
        void ask(prefillQuestion);
      }
    },
    [ask]
  );

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const openMemory = useCallback((key: MemoryKey) => setMemoryOpen(key), []);
  const closeMemory = useCallback(() => setMemoryOpen(null), []);

  const value = useMemo<AssistantContextValue>(
    () => ({
      messages,
      busy,
      expression,
      mode,
      drawerOpen,
      memoryOpen,
      askInView,
      heroInView,
      setAskInView,
      setHeroInView,
      scrollToAsk,
      openDrawer,
      closeDrawer,
      openMemory,
      closeMemory,
      ask,
      stop,
      reset,
    }),
    [
      messages,
      busy,
      expression,
      mode,
      drawerOpen,
      memoryOpen,
      askInView,
      heroInView,
      setAskInView,
      setHeroInView,
      scrollToAsk,
      openDrawer,
      closeDrawer,
      openMemory,
      closeMemory,
      ask,
      stop,
      reset,
    ]
  );

  return (
    <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>
  );
}
