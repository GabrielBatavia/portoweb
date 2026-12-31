"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUp,
  Box,
  FileText,
  Info,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import {
  LABEL_BY_STATE,
  MODE_BADGE_LABEL,
  PORTRAIT_BY_STATE,
  SUGGESTED_PROMPTS,
  useAssistant,
  type MemoryKey,
} from "@/components/assistant/assistant-provider";
import Portrait3DCanvas from "@/components/assistant/portrait-3d-canvas";

const ASK_PROMPTS = [
  "Where are you based and what are you researching at NFU?",
  "Walk me through your Petrokimia Gresik internship.",
  "What did you build at CV LetConnect Canada?",
  "Tell me about Visual Defect Detection and LLMForAutism.",
] as const;

const PROFILE_SHORTCUTS: { label: string; key: MemoryKey }[] = [
  { label: "Profile", key: "profile" },
  { label: "Experience", key: "experience" },
  { label: "Work", key: "work" },
  { label: "Awards", key: "recognition" },
];

/**
 * Neural Theatre AI Stage (`#ask`) placed right after `#hero` and before `#work`.
 * Left: Crisp 5-state realistic portrait with scroll-driven 2.5D depth tilt and
 * amber rim lighting, plus an optional clean switch to preview the stylized
 * Blender 3D bust (`gabriel-bust.glb`) with smooth loading and error states.
 * Right: Full multi-turn SSE streaming chat console built with template design tokens,
 * gracefully serving verified profile summaries when live AI is unconfigured.
 */
const AskSection = () => {
  const {
    messages,
    busy,
    expression,
    mode,
    ask,
    stop,
    reset,
    setAskInView,
    openMemory,
  } = useAssistant();
  const { disable3D, reducedMotion, ready: perfReady } = usePerfProfile();

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  const [input, setInput] = useState("");
  const [scrollDepth, setScrollDepth] = useState(0);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("2d");
  const [modelStatus, setModelStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [sectionVisible, setSectionVisible] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const inputFocusedRef = useRef(false);

  const canUse3D = perfReady && !disable3D && !reducedMotion;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setSectionVisible(visible);
        setAskInView(visible);
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    const updateDepth = () => {
      if (inputFocusedRef.current && window.innerWidth < 768) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.65;
      const end = -Math.max(120, rect.height * 0.28);
      const raw = (start - rect.top) / Math.max(1, start - end);
      setScrollDepth(Math.max(0, Math.min(1, raw)));
    };

    updateDepth();
    window.addEventListener("scroll", updateDepth, { passive: true });
    window.addEventListener("resize", updateDepth, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", updateDepth);
      window.removeEventListener("resize", updateDepth);
    };
  }, [setAskInView]);

  useEffect(() => {
    const onFocusChat = () => {
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("portfolio:focus-chat", onFocusChat);
    return () => window.removeEventListener("portfolio:focus-chat", onFocusChat);
  }, []);

  // Scroll only the internal Radix transcript viewport so the page never jumps.
  useEffect(() => {
    if (messages.length === 0) return;
    const viewport = scrollAreaRef.current?.querySelector<HTMLElement>(
      "[data-radix-scroll-area-viewport]"
    );
    if (!viewport) return;
    viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleStatusChange = useCallback(
    (status: "loading" | "ready" | "error") => setModelStatus(status),
    []
  );

  const handleStagePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || busy) return;
    const q = input;
    setInput("");
    void ask(q);
  };

  // Keep 2D portrait visible until the GLB bust finishes loading to avoid a blank flash.
  const bustRequested = canUse3D && viewMode === "3d";
  const showing3D = bustRequested && modelStatus === "ready";
  const loading3D = bustRequested && modelStatus === "loading";

  const depthTiltX = reducedMotion ? 0 : (0.5 - scrollDepth) * 6 - parallax.y * 5;
  const depthTiltY = reducedMotion ? 0 : (scrollDepth - 0.5) * 7 + parallax.x * 7;
  const portraitScale = reducedMotion ? 1 : 1.03 + scrollDepth * 0.04;

  const statusColor =
    expression === "error"
      ? "bg-red-500"
      : expression === "speaking" || expression === "thinking"
        ? "bg-primary"
        : mode === "unconfigured"
          ? "bg-amber-400"
          : "bg-emerald-400";

  const badgeTone =
    mode === "live"
      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400"
      : mode === "demo"
        ? "border-primary/40 bg-primary/10 text-primary"
        : "border-border bg-secondary/60 text-muted-foreground";

  return (
    <SectionWrapper id="ask" className="relative max-w-7xl mx-auto py-20 sm:py-24 px-4 sm:px-6 scroll-mt-16">
      <div ref={sectionRef}>
        <SectionHeader
          id="ask"
          title="Ask Gabriel AI"
          desc="Interactive portrait & recruiter assistant grounded in the verified portfolio and résumé."
          className="static mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Left column (5 cols): 5-state portrait with 2.5D depth tilt + optional 3D bust preview */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="md:col-span-5 pointer-events-auto"
          >
            <Card className="relative h-full overflow-hidden rounded-2xl border-border bg-card/85 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-56 w-56 rounded-full bg-primary/15 blur-[80px]"
              />

              <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4 pb-2">
                <Badge
                  variant="outline"
                  className="gap-1.5 rounded-full border-border bg-background/60 px-2.5 py-1 text-[11px] font-medium text-foreground"
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      statusColor,
                      (expression === "speaking" || expression === "thinking") &&
                        "motion-safe:animate-pulse"
                    )}
                  />
                  <span>{LABEL_BY_STATE[expression]}</span>
                </Badge>

                {canUse3D && (
                  <div
                    role="group"
                    aria-label="Portrait view mode"
                    data-testid="stage-mode-badge"
                    className="inline-flex items-center rounded-full border border-border bg-background/60 p-0.5 text-[10px] font-semibold"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode("2d")}
                      aria-pressed={!bustRequested || modelStatus === "error"}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        !bustRequested || modelStatus === "error"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <UserRound className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>Portrait</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("3d")}
                      aria-pressed={bustRequested && modelStatus !== "error"}
                      disabled={modelStatus === "error"}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        bustRequested && modelStatus !== "error"
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {loading3D ? (
                        <Loader2 className="h-2.5 w-2.5 motion-safe:animate-spin" aria-hidden="true" />
                      ) : (
                        <Box className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                      <span>3D Bust</span>
                    </button>
                  </div>
                )}
              </div>

              <div
                data-testid="portrait-stage"
                data-mode={showing3D ? "3d" : "2d"}
                data-depth={scrollDepth.toFixed(2)}
                onPointerMove={handleStagePointer}
                onPointerLeave={() => setParallax({ x: 0, y: 0 })}
                className="relative flex-1 min-h-[340px] sm:min-h-[410px] w-full overflow-hidden"
                style={{ perspective: "1100px" }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(245,158,11,0.18),transparent_65%)]"
                />

                {/* Animated rim ring reacting to AI state */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 h-[78%] w-[78%] rounded-full border transition-colors duration-500",
                    expression === "speaking" || expression === "thinking"
                      ? "border-primary/50 shadow-[0_0_50px_rgba(245,158,11,0.2)]"
                      : "border-primary/15"
                  )}
                />

                {/* 2D realistic 5-state portrait with crisp scroll-driven 2.5D perspective tilt */}
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    showing3D ? "opacity-0 pointer-events-none" : "opacity-100"
                  )}
                  style={{
                    transform: reducedMotion
                      ? undefined
                      : `rotateX(${depthTiltX.toFixed(2)}deg) rotateY(${depthTiltY.toFixed(2)}deg) scale(${portraitScale.toFixed(3)})`,
                    transformStyle: "preserve-3d",
                    transition: "opacity 420ms ease, transform 220ms ease-out",
                  }}
                >
                  {(Object.keys(PORTRAIT_BY_STATE) as Array<keyof typeof PORTRAIT_BY_STATE>)
                    .filter((k) => k !== "listening")
                    .map((key) => {
                      const isCurrent =
                        key === (expression === "listening" ? "greeting" : expression);
                      return (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={key}
                          src={PORTRAIT_BY_STATE[key]}
                          alt={
                            isCurrent
                              ? `Gabriel Batavia portrait (${LABEL_BY_STATE[expression]})`
                              : ""
                          }
                          aria-hidden={!isCurrent}
                          loading={key === "idle" || key === "greeting" ? "eager" : "lazy"}
                          className={cn(
                            "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 select-none",
                            isCurrent ? "opacity-100" : "opacity-0"
                          )}
                        />
                      );
                    })}

                  {/* Subtle specular amber light sheen tracking pointer & scroll */}
                  {!reducedMotion && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 mix-blend-screen opacity-25"
                      style={{
                        background: `radial-gradient(circle at ${50 + parallax.x * 26}% ${36 + parallax.y * 22}%, rgba(245,158,11,0.55), transparent 52%)`,
                      }}
                    />
                  )}
                </div>

                {/* Stylized 3D GLB bust mounted cleanly on demand */}
                {bustRequested && modelStatus !== "error" && (
                  <Portrait3DCanvas
                    morph={1}
                    active={sectionVisible && showing3D}
                    onStatusChange={handleStatusChange}
                  />
                )}

                {loading3D && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/85 px-3.5 py-1.5 text-xs font-medium text-foreground backdrop-blur-md shadow-md">
                      <Loader2 className="h-3.5 w-3.5 text-primary motion-safe:animate-spin" aria-hidden="true" />
                      <span>Loading 3D bust...</span>
                    </span>
                  </div>
                )}

                {bustRequested && modelStatus === "error" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center px-4"
                  >
                    <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/90 px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-md shadow-md">
                      <Info className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>3D preview unavailable in this browser.</span>
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card via-card/70 to-transparent"
                />
              </div>

              <div className="relative z-10 px-4 pb-4 pt-2 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    {loading3D
                      ? "Loading stylized 3D bust..."
                      : showing3D
                        ? "Stylized 3D bust preview · GLB"
                        : modelStatus === "error"
                          ? "3D unavailable · showing 2D portrait"
                          : "5-state portrait · live depth tilt"}
                  </span>
                  <span className="font-mono text-primary">
                    {showing3D ? "3D" : `${Math.round(scrollDepth * 100)}%`}
                  </span>
                </div>
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-border/60">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-150"
                    style={{ width: `${showing3D ? 100 : Math.round(scrollDepth * 100)}%` }}
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right column (7 cols): Full Neural Theatre AI chat console */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="md:col-span-7 pointer-events-auto"
          >
            <Card className="h-full rounded-2xl border-border bg-card/85 backdrop-blur-md shadow-xl flex flex-col">
              <CardHeader className="border-b border-border/70 pb-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl font-bold">
                      <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
                      <span>Ask Gabriel’s AI assistant</span>
                    </CardTitle>
                    <CardDescription className="mt-1 text-xs sm:text-sm text-muted-foreground">
                      Answers are based on Gabriel’s portfolio and résumé.
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    {mode !== "unknown" && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                          badgeTone
                        )}
                      >
                        {MODE_BADGE_LABEL[mode]}
                      </Badge>
                    )}
                    {messages.length > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={reset}
                        className="gap-1.5 rounded-full h-7 px-3 text-xs"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        Clear
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-0 min-h-[280px] sm:min-h-[360px]">
                {mode === "unconfigured" && (
                  <div
                    role="status"
                    className="mx-4 mt-4 rounded-xl border border-primary/30 bg-primary/5 px-3.5 py-2.5 text-xs text-foreground/90 flex flex-col gap-2"
                  >
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 shrink-0 text-primary mt-0.5" aria-hidden="true" />
                      <p className="leading-relaxed">
                        Live AI is offline right now. Questions still return instant
                        summaries from Gabriel’s verified CV profile — or jump directly
                        to a section below.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pl-6">
                      {PROFILE_SHORTCUTS.map((item) => (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => openMemory(item.key)}
                          className="rounded-full border border-border/80 bg-background/70 px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {item.label}
                        </button>
                      ))}
                      <Link
                        href="/resume"
                        className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/70 px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-primary/60 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        <span>Résumé</span>
                      </Link>
                    </div>
                  </div>
                )}

                <ScrollArea
                  ref={scrollAreaRef}
                  className="flex-1 max-h-[360px] px-4 sm:px-5 py-4"
                  data-lenis-prevent
                >
                  {messages.length === 0 ? (
                    <div className="space-y-5 py-2">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Start with a recruiter prompt below or type your own question
                        about Gabriel’s research at National Formosa University,
                        internships, shipped projects, or credentials.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {ASK_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => void ask(prompt)}
                            className="rounded-xl border border-border/80 bg-background/55 px-3.5 py-3 text-left text-xs leading-relaxed text-foreground/90 transition-colors hover:border-primary/60 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3" aria-live="polite" aria-atomic="false">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className={cn(
                            "flex",
                            m.role === "user" ? "justify-end" : "justify-start"
                          )}
                        >
                          <div
                            className={cn(
                              "max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap",
                              m.role === "user"
                                ? "bg-primary text-primary-foreground font-medium"
                                : m.isError
                                  ? "border border-destructive/40 bg-destructive/10 text-foreground"
                                  : "border border-border/70 bg-background/70 text-foreground"
                            )}
                          >
                            {m.text || (
                              <span className="text-muted-foreground">Thinking...</span>
                            )}
                            {m.streaming && (
                              <span className="ml-1 inline-block h-3.5 w-1.5 bg-primary align-middle motion-safe:animate-pulse" />
                            )}
                            {m.source === "profile" && !m.streaming && (
                              <span className="mt-1.5 block text-[11px] font-medium text-muted-foreground">
                                Verified profile summary · Live AI offline
                              </span>
                            )}
                            {m.stopped && m.text && !m.text.startsWith("Response stopped.") && (
                              <span className="mt-1.5 block text-[11px] font-medium text-muted-foreground">
                                Response stopped.
                              </span>
                            )}
                            {m.isError && (
                              <div className="mt-2.5 flex flex-wrap gap-2">
                                {m.retryQuestion && (
                                  <button
                                    type="button"
                                    onClick={() => void ask(m.retryQuestion!)}
                                    disabled={busy}
                                    className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-primary/60 hover:text-primary disabled:opacity-50"
                                  >
                                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                                    Retry
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => openMemory("profile")}
                                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground hover:border-primary/60 hover:text-primary"
                                >
                                  Browse profile
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </ScrollArea>

                <div className="border-t border-border/70 bg-background/40 p-4 space-y-2.5">
                  {messages.length > 0 && !busy && (
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED_PROMPTS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => void ask(q)}
                          className="rounded-full border border-border/70 bg-background/50 px-2.5 py-1 text-[11px] text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
                        >
                          {q.length > 42 ? `${q.slice(0, 40)}…` : q}
                        </button>
                      ))}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onFocus={() => {
                        inputFocusedRef.current = true;
                      }}
                      onBlur={() => {
                        inputFocusedRef.current = false;
                      }}
                      disabled={busy}
                      maxLength={1000}
                      placeholder={
                        mode === "unconfigured"
                          ? "Ask about NFU, Petrokimia, LetConnect, awards, or contact..."
                          : "Ask about NFU research, Petrokimia, LetConnect, or projects..."
                      }
                      aria-label="Ask Gabriel's AI assistant"
                      className={cn(
                        "min-w-0 flex-1 rounded-full border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground",
                        "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                      )}
                    />
                    {busy ? (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={stop}
                        aria-label="Stop response"
                        className="gap-1.5 rounded-full border-primary/50 bg-primary/15 px-3.5 sm:px-4 text-primary hover:bg-primary/25 shrink-0"
                      >
                        <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                        <span className="hidden sm:inline">Stop response</span>
                        <span className="sm:hidden">Stop</span>
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        disabled={!input.trim()}
                        aria-label="Send question"
                        className="gap-1.5 rounded-full px-5 shrink-0"
                      >
                        <span>Send</span>
                        <ArrowUp className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    )}
                  </form>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AskSection;
