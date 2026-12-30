"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, ChevronUp } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  ADDITIONAL_SKILLS,
  SKILL_CATEGORIES,
  SKILLS,
  type AdditionalSkill,
  type Skill,
} from "@/data/constants";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";
import { useSceneStatus } from "@/lib/scene-health";
import { setSelectedSkill, useSelectedSkill } from "@/lib/skill-selection";

/**
 * Keeps the interactive 3D keyboard and its built-in 3D heading 100% unobstructed,
 * placing the slim live inspector pill cleanly beneath the keyboard stage.
 * Automatically expands into the full HTML skill grid when reduced motion,
 * Data Saver, or WebGL fallback is active.
 */
const SkillsSection = () => {
  const { disable3D, ready } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showFallbackGrid = !ready || disable3D || sceneStatus !== "ready";
  const [indexExpanded, setIndexExpanded] = useState(false);
  const selectedSkill = useSelectedSkill();
  const [selectedAdditional, setSelectedAdditional] =
    useState<AdditionalSkill | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showFallbackGrid, indexExpanded]);

  const activeTitle =
    selectedAdditional?.label ?? selectedSkill?.label ?? "Interactive Tech Keyboard";
  const activeCategory = selectedAdditional
    ? "Software & Tooling"
    : (selectedSkill?.category ?? "24 Keycaps + 5 Additional Skills");
  const activeDescription =
    selectedAdditional?.description ??
    selectedSkill?.shortDescription ??
    "Hover, tap, or press keys on the 3D keyboard to inspect each tool.";

  const handleSelectKeySkill = (skill: Skill) => {
    setSelectedAdditional(null);
    setSelectedSkill(skill);
  };

  const handleSelectAdditional = (item: AdditionalSkill) => {
    setSelectedSkill(null);
    setSelectedAdditional(item);
  };

  const showGrid = showFallbackGrid || indexExpanded;

  return (
    <SectionWrapper
      id="skills"
      className={cn(
        "relative w-full py-20 px-4 sm:px-6 scroll-mt-16",
        showFallbackGrid
          ? "min-h-screen flex flex-col justify-center"
          : "min-h-[118vh] flex flex-col justify-between pointer-events-none"
      )}
    >
      <div className="mx-auto w-full max-w-5xl">
        <SectionHeader
          id="skills"
          title="Skills"
          desc={
            showFallbackGrid
              ? "Tools I build and evaluate with."
              : "(hint: hover, tap, or press a key)"
          }
          className="static mb-2"
        />
      </div>

      {/* Completely unobstructed viewport for the 3D keyboard & native 3D label */}
      {!showFallbackGrid && (
        <div
          className="h-[60vh] min-h-[420px] w-full pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Inspector pill + expandable HTML skill index cleanly below the 3D stage */}
      <div className="mx-auto w-full max-w-6xl space-y-4 pointer-events-auto">
        <div
          aria-live="polite"
          className="mx-auto max-w-2xl rounded-2xl border border-primary/30 bg-card/75 px-5 py-3 backdrop-blur-xl shadow-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm sm:text-base font-bold text-foreground">
              {activeTitle}
            </h3>
            <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
              {activeCategory}
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted-foreground">
            {activeDescription}
          </p>
        </div>

        {!showFallbackGrid && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setIndexExpanded((prev) => !prev)}
              aria-expanded={indexExpanded}
              className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/75 px-5 py-2 text-xs font-semibold text-foreground backdrop-blur-md transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>
                {indexExpanded
                  ? "Hide accessible skill index"
                  : "Browse all 29 skills (HTML index)"}
              </span>
              {indexExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        )}

        {showGrid && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              {SKILL_CATEGORIES.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-border/80 bg-card/85 p-4 sm:p-5 backdrop-blur-md"
                >
                  <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-primary">
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.keys.map((keyName) => {
                      const skill = SKILLS[keyName];
                      const isActive =
                        !selectedAdditional && selectedSkill?.name === skill.name;
                      return (
                        <li key={skill.name}>
                          <button
                            type="button"
                            onClick={() => handleSelectKeySkill(skill)}
                            onMouseEnter={() => handleSelectKeySkill(skill)}
                            onFocus={() => handleSelectKeySkill(skill)}
                            className={cn(
                              "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              isActive
                                ? "border-primary bg-primary/15 text-foreground"
                                : "border-border/70 bg-secondary/30 text-foreground/85 hover:border-primary/50 hover:bg-secondary/60"
                            )}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={skill.icon}
                              alt=""
                              width={18}
                              height={18}
                              className="h-4 w-4 shrink-0 object-contain"
                            />
                            <span>{skill.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border/80 bg-card/85 p-4 sm:p-5 backdrop-blur-md">
              <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-primary">
                Additional Software & Workflow Skills
              </h3>
              <ul className="flex flex-wrap gap-2.5">
                {ADDITIONAL_SKILLS.map((item) => {
                  const isActive = selectedAdditional?.id === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectAdditional(item)}
                        onMouseEnter={() => handleSelectAdditional(item)}
                        onFocus={() => handleSelectAdditional(item)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isActive
                            ? "border-primary bg-primary/15 text-foreground"
                            : "border-border/70 bg-secondary/35 text-foreground/85 hover:border-primary/50 hover:bg-secondary/60"
                        )}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.icon}
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 shrink-0 object-contain"
                        />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </>
        )}
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
