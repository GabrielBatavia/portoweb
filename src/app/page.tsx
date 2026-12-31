"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import HeroSection from "@/components/sections/hero";
import AskSection from "@/components/sections/ask";
import ProjectsSection from "@/components/sections/projects";
import ExperienceSection from "@/components/sections/experience";
import SkillsSection from "@/components/sections/skills";
import AboutSection from "@/components/sections/about";
import ContactSection from "@/components/sections/contact";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main id="main-content" className={cn("bg-background/95 dark:bg-transparent canvas-overlay-mode")}>
        <HeroSection />
        <AskSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
