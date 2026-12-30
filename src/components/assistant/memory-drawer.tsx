"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Sparkles } from "lucide-react";
import { config } from "@/data/config";
import { AWARDS, CERTIFICATIONS, EDUCATION, EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";
import { useAssistant, type MemoryKey } from "./assistant-provider";

const MEMORY_META: Record<MemoryKey, { number: string; title: string; question: string }> = {
  profile: {
    number: "01",
    title: "Profile & Education",
    question: "Where are you based and what are you researching at NFU?",
  },
  experience: {
    number: "02",
    title: "Experience & Leadership",
    question: "Walk me through your Petrokimia Gresik and LetConnect Canada roles.",
  },
  work: {
    number: "03",
    title: "Selected Work",
    question: "Which project best shows your applied AI and evaluation work?",
  },
  recognition: {
    number: "04",
    title: "Awards & Certifications",
    question: "Summarize your key awards and technical certifications.",
  },
};

export default function MemoryDrawer() {
  const { memoryOpen, closeMemory, openDrawer } = useAssistant();

  useEffect(() => {
    if (!memoryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMemory();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [memoryOpen, closeMemory]);

  const meta = memoryOpen ? MEMORY_META[memoryOpen] : null;

  return (
    <AnimatePresence>
      {memoryOpen && meta && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMemory}
            className="fixed inset-0 z-[1090] bg-black/55 backdrop-blur-[2px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={meta.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-3 right-3 z-[1100] flex w-[calc(100vw-1.5rem)] max-w-lg flex-col overflow-hidden rounded-3xl border border-border bg-card/95 backdrop-blur-2xl shadow-2xl"
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-border/80 px-6 py-4">
              <div>
                <span className="font-mono text-xs text-primary">{meta.number}</span>
                <h2 className="font-display text-lg font-bold text-foreground">
                  {meta.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeMemory}
                aria-label="Close memory drawer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5 text-sm" data-lenis-prevent>
              {memoryOpen === "profile" && (
                <>
                  <p className="text-muted-foreground leading-relaxed">{config.about}</p>
                  <div className="space-y-3 pt-2">
                    {EDUCATION.map((edu) => (
                      <div key={edu.institution} className="rounded-xl border border-border bg-background/60 p-4">
                        <p className="font-semibold text-foreground">{edu.institution}</p>
                        <p className="text-xs text-primary mt-0.5">{edu.program}</p>
                        <p className="text-xs text-muted-foreground mt-1">{edu.period} · {edu.detail}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {memoryOpen === "experience" && (
                <div className="space-y-3">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.id} className="rounded-xl border border-border bg-background/60 p-4 space-y-1.5">
                      <p className="font-semibold text-foreground">{exp.title}</p>
                      <p className="text-xs text-primary">{exp.company}</p>
                      <p className="text-xs text-muted-foreground">
                        {exp.periods.map((p) => `${p.start} - ${p.end}`).join(", ")}
                      </p>
                      <ul className="list-disc ml-4 text-xs text-muted-foreground space-y-1 pt-1">
                        {exp.description.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {memoryOpen === "work" && (
                <div className="space-y-3">
                  {projects.map((p) => (
                    <div key={p.id} className="rounded-xl border border-border bg-background/60 p-4 space-y-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        {p.category}
                      </p>
                      <p className="font-semibold text-foreground">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.summary}</p>
                    </div>
                  ))}
                </div>
              )}

              {memoryOpen === "recognition" && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Awards
                    </p>
                    {AWARDS.map((a) => (
                      <div key={a.title} className="rounded-xl border border-border bg-background/60 p-3.5">
                        <p className="font-semibold text-foreground text-xs">{a.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{a.context} ({a.year})</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Certifications
                    </p>
                    {CERTIFICATIONS.map((c) => (
                      <div key={c.title} className="rounded-xl border border-border bg-background/60 p-3.5">
                        <p className="font-semibold text-foreground text-xs">{c.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {c.issuer}{c.date ? ` · ${c.date}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border/80 px-6 py-4">
              <button
                type="button"
                onClick={() => {
                  const q = meta.question;
                  closeMemory();
                  openDrawer(q);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ask Gabriel AI about {meta.title}
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
