"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  FileText,
  Info,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  LABEL_BY_STATE,
  MODE_BADGE_LABEL,
  PORTRAIT_BY_STATE,
  SUGGESTED_PROMPTS,
  useAssistant,
} from "./assistant-provider";

export default function AssistantDrawer() {
  const {
    messages,
    busy,
    expression,
    mode,
    drawerOpen,
    heroInView,
    askInView,
    openDrawer,
    closeDrawer,
    openMemory,
    ask,
    stop,
    reset,
  } = useAssistant();

  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (drawerOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = prevOverflow;
        previousFocusRef.current?.focus({ preventScroll: true });
      };
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, closeDrawer]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, drawerOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || busy) return;
    const q = input;
    setInput("");
    void ask(q);
  };

  const showFloatingPill = !drawerOpen && !heroInView && !askInView;
  const pillSubtitle = busy
    ? LABEL_BY_STATE[expression]
    : mode === "live"
      ? "Live AI assistant"
      : mode === "demo"
        ? "Verified demo"
        : mode === "unconfigured"
          ? "Profile guide · offline"
          : "Verified CV guide";

  const badgeTone =
    mode === "live"
      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
      : mode === "demo"
        ? "border-primary/40 bg-primary/10 text-primary"
        : "border-border bg-secondary/60 text-muted-foreground";

  return (
    <>
      {/* Floating assistant pill visible once user scrolls past Hero and Ask */}
      <AnimatePresence>
        {showFloatingPill && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.92 }}
            transition={{ duration: 0.25 }}
            onClick={() => openDrawer()}
            aria-label="Open Gabriel AI chat"
            className={cn(
              "fixed bottom-5 right-5 z-[900] flex items-center gap-2.5 rounded-full",
              "border border-primary/40 bg-background/85 py-1.5 pl-1.5 pr-4 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.8)]",
              "backdrop-blur-xl transition-colors hover:border-primary hover:bg-card",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-full border border-border/70">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PORTRAIT_BY_STATE[expression]}
                alt=""
                className="h-full w-full object-cover object-top"
              />
              <span
                className={cn(
                  "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background",
                  expression === "error"
                    ? "bg-red-500"
                    : busy
                      ? "bg-primary motion-safe:animate-pulse"
                      : mode === "unconfigured"
                        ? "bg-amber-400"
                        : "bg-emerald-400"
                )}
              />
            </span>
            <span className="flex flex-col items-start text-left">
              <span className="text-xs font-semibold text-foreground leading-tight">
                Ask Gabriel AI
              </span>
              <span className="text-[10px] text-muted-foreground leading-tight">
                {pillSubtitle}
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Full streaming chat drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDrawer}
              className="fixed inset-0 z-[1090] bg-black/55 backdrop-blur-[2px]"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Gabriel AI Portfolio Assistant"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "fixed inset-y-3 right-3 z-[1100] flex w-[calc(100vw-1.5rem)] max-w-md flex-col overflow-hidden",
                "rounded-3xl border border-border bg-card/95 backdrop-blur-2xl shadow-2xl"
              )}
              data-lenis-prevent
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border/80 px-5 py-4 gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-primary/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PORTRAIT_BY_STATE[expression]}
                      alt="Gabriel portrait"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-sm font-bold text-foreground truncate">
                      Ask Gabriel AI
                    </h2>
                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground flex-wrap">
                      <span
                        className={cn(
                          "inline-block h-1.5 w-1.5 rounded-full",
                          expression === "error"
                            ? "bg-red-500"
                            : busy
                              ? "bg-primary motion-safe:animate-pulse"
                              : mode === "unconfigured"
                                ? "bg-amber-400"
                                : "bg-emerald-400"
                        )}
                      />
                      <span>{LABEL_BY_STATE[expression]}</span>
                      {mode !== "unknown" && (
                        <span
                          className={cn(
                            "rounded-full border px-1.5 py-px text-[9px] font-semibold uppercase tracking-wide",
                            badgeTone
                          )}
                        >
                          {MODE_BADGE_LABEL[mode]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={reset}
                      aria-label="Clear conversation"
                      title="Clear conversation"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close assistant drawer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {mode === "unconfigured" && (
                <div
                  role="status"
                  className="mx-4 mt-3 rounded-xl border border-primary/30 bg-primary/5 px-3 py-2 text-[11px] text-foreground/90 space-y-1.5"
                >
                  <p className="flex items-start gap-1.5 leading-relaxed">
                    <Info className="h-3.5 w-3.5 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                    <span>
                      Live AI is offline. Prompts return instant verified CV summaries.
                    </span>
                  </p>
                  <div className="flex flex-wrap gap-1.5 pl-5">
                    <button
                      type="button"
                      onClick={() => {
                        closeDrawer();
                        openMemory("profile");
                      }}
                      className="rounded-full border border-border/80 bg-background/70 px-2 py-0.5 text-[10px] font-medium hover:border-primary/60 hover:text-primary"
                    >
                      Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeDrawer();
                        openMemory("experience");
                      }}
                      className="rounded-full border border-border/80 bg-background/70 px-2 py-0.5 text-[10px] font-medium hover:border-primary/60 hover:text-primary"
                    >
                      Experience
                    </button>
                    <Link
                      href="/resume"
                      onClick={closeDrawer}
                      className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/70 px-2 py-0.5 text-[10px] font-medium hover:border-primary/60 hover:text-primary"
                    >
                      <FileText className="h-2.5 w-2.5" aria-hidden="true" />
                      Résumé
                    </Link>
                  </div>
                </div>
              )}

              {/* Messages */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-5 py-4 space-y-3"
                aria-live="polite"
                aria-atomic="false"
                data-lenis-prevent
              >
                {messages.length === 0 ? (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-border/80 bg-background/60 p-4 text-xs leading-relaxed text-muted-foreground">
                      <p className="font-semibold text-foreground mb-1 flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        AI-powered portfolio guide
                      </p>
                      <p>
                        Ask about my NFU research internship, PT Petrokimia Gresik,
                        LetConnect Canada, projects, or credentials. Answers stay
                        grounded in the verified CV profile.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        Suggested questions
                      </p>
                      {SUGGESTED_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void ask(q)}
                          className="block w-full rounded-xl border border-border/70 bg-background/50 px-3.5 py-2.5 text-left text-xs text-foreground/90 transition-colors hover:border-primary/60 hover:bg-primary/10"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className={cn(
                        "flex",
                        m.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap",
                          m.role === "user"
                            ? "bg-primary text-primary-foreground font-medium"
                            : m.isError
                              ? "border border-destructive/40 bg-destructive/10 text-foreground"
                              : "border border-border/70 bg-background/75 text-foreground"
                        )}
                      >
                        {m.text || (
                          <span className="text-muted-foreground">Thinking...</span>
                        )}
                        {m.streaming && (
                          <span className="ml-1 inline-block h-3 w-1.5 bg-primary align-middle motion-safe:animate-pulse" />
                        )}
                        {m.source === "profile" && !m.streaming && (
                          <span className="mt-1.5 block text-[10px] font-medium text-muted-foreground">
                            Verified profile summary · Live AI offline
                          </span>
                        )}
                        {m.stopped && m.text && !m.text.startsWith("Response stopped.") && (
                          <span className="mt-1.5 block text-[10px] font-medium text-muted-foreground">
                            Response stopped.
                          </span>
                        )}
                        {m.isError && m.retryQuestion && (
                          <button
                            type="button"
                            onClick={() => void ask(m.retryQuestion!)}
                            disabled={busy}
                            className="mt-2 inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2 py-0.5 text-[10px] font-medium hover:border-primary/60 hover:text-primary disabled:opacity-50"
                          >
                            <RefreshCw className="h-2.5 w-2.5" aria-hidden="true" />
                            Retry
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Composer */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-border/80 bg-background/60 p-4 flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={busy}
                  maxLength={1000}
                  placeholder="Type a question for Gabriel AI..."
                  aria-label="Message Gabriel AI"
                  className="min-w-0 flex-1 rounded-full border border-border bg-card px-4 py-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                />
                {busy ? (
                  <button
                    type="button"
                    onClick={stop}
                    aria-label="Stop response"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-primary/15 text-primary hover:bg-primary/25"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
