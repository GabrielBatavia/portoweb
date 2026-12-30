"use client";
import React, { useState } from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight, FlaskConical, Sparkles } from "lucide-react";
import { motion } from "motion/react";

import projects, { ADDITIONAL_RESEARCH, Project } from "@/data/projects";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import ScrollingPreview from "../scrolling-preview";
import { cn } from "@/lib/utils";
import { useAssistant } from "../assistant/assistant-provider";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="work" className="max-w-7xl mx-auto py-20 sm:py-24 px-4 sm:px-6 scroll-mt-16">
      <SectionHeader
        id="work"
        title="Selected Work"
        desc="Evaluations, applied LLM systems, and production web engineering with verifiable scope."
        className="static mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
            className={cn(
              "pointer-events-auto",
              project.featured ? "md:col-span-3" : "md:col-span-2"
            )}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      <div className="mt-10 pointer-events-auto rounded-2xl border border-border/80 bg-card/85 backdrop-blur-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              {ADDITIONAL_RESEARCH.title}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {ADDITIONAL_RESEARCH.description}
            </p>
          </div>
        </div>
        <Link
          href={ADDITIONAL_RESEARCH.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-secondary/40 px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/60 hover:text-primary transition-colors"
        >
          <span>View Exploratory Repo</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const { openDrawer } = useAssistant();

  return (
    <ResponsiveDialog open={open} onOpenChange={setOpen}>
      <ResponsiveDialogTrigger asChild>
        <button
          type="button"
          className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/90 text-left backdrop-blur-sm transition-colors duration-300 hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        >
          <div
            className="relative w-full overflow-hidden border-b border-border/60"
            style={{ aspectRatio: "3/2" }}
          >
            <ScrollingPreview
              src={project.src}
              alt={project.title}
              isHovered={isHovered}
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 gap-3">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {project.category}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
            </div>
            <p className="text-xs font-medium text-foreground/80 border-t border-border/60 pt-3">
              Evidence: {project.evidenceNote}
            </p>
          </div>
        </button>
      </ResponsiveDialogTrigger>

      <ResponsiveDialogContent className="md:max-w-3xl md:h-[82vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
        <div className="shrink-0 border-b border-border bg-background/95 backdrop-blur-sm px-6 sm:px-8 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 min-w-0">
              <ResponsiveDialogTitle className="font-display text-xl md:text-2xl font-bold text-foreground tracking-tight">
                {project.title}
              </ResponsiveDialogTitle>
              <ResponsiveDialogDescription className="sr-only">
                {project.summary}
              </ResponsiveDialogDescription>
              <span className="shrink-0 text-[11px] uppercase tracking-widest text-primary border border-primary/40 bg-primary/10 rounded-full px-3 py-0.5">
                {project.category}
              </span>
            </div>
            <div className="shrink-0 flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openDrawer(`Tell me more about ${project.title} and your role in it.`);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/45 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ask AI</span>
              </button>
              {project.github && project.github !== "#" && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <span>Source / Report</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
              {project.live && project.live !== "#" && (
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-foreground hover:border-primary/60 transition-colors"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>

        <ScrollArea className="flex-1" type="always" data-lenis-prevent>
          <div className="px-6 sm:px-8 py-7 space-y-8">
            <div className="flex flex-col md:flex-row gap-6 md:gap-10">
              {project.skills.primary?.length > 0 && (
                <div className="flex flex-col items-start gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                    Core Stack
                  </span>
                  <FloatingDock items={project.skills.primary} />
                </div>
              )}
              {project.skills.supporting?.length > 0 && (
                <div className="flex flex-col items-start gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                    Focus & Tooling
                  </span>
                  <FloatingDock items={project.skills.supporting} />
                </div>
              )}
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <div>{project.content}</div>

            <div className="rounded-xl border border-border bg-secondary/30 px-4 py-3 text-xs text-muted-foreground">
              Evidence basis: {project.evidenceNote}
            </div>
          </div>
        </ScrollArea>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default ProjectsSection;
