"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { Button, buttonVariants } from "../ui/button";
import { ArrowDownRight, FileText, MapPin } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import ScrollDownIcon from "../scroll-down-icon";
import { BlurIn, BoxReveal } from "../reveal-animations";
import { usePreloader } from "../preloader";
import { useAssistant } from "../assistant/assistant-provider";

const Blur = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.ReactNode;
}) => (animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>);

const Box = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.JSX.Element;
}) =>
  animate ? (
    <BoxReveal delay={delay} width="fit-content" boxColor="hsl(var(--primary) / 0.85)">
      {children}
    </BoxReveal>
  ) : (
    <div>{children}</div>
  );

/**
 * Preserves the exact Naresh-Khatri/3d-portfolio desktop Hero composition:
 * left column carries display typography + CTAs (including Ask Gabriel AI
 * shortcut with portrait avatar), right column stays open for the floating 3D keyboard.
 */
const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { scrollToAsk, setHeroInView } = useAssistant();
  const heroRef = useRef<HTMLDivElement | null>(null);
  const parts = config.author.split(" ");

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setHeroInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [setHeroInView]);

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen")}>
      <div
        ref={heroRef}
        className="mx-auto grid max-w-7xl md:grid-cols-12 min-h-screen items-center px-6 pt-24 pb-20"
      >
        <div className="relative z-20 md:col-span-7 flex flex-col items-start text-left pointer-events-auto">
          <Blur animate={!isLoading} delay={0.12}>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary mb-5 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{config.location}</span>
            </div>
          </Blur>

          <Blur animate={!isLoading} delay={0.2}>
            <p className="font-sans text-sm sm:text-base font-medium text-muted-foreground mb-1">
              Hi, I am
            </p>
          </Blur>

          <Blur animate={!isLoading} delay={0.3}>
            <h1 className="font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-5xl xl:text-[4.25rem] leading-[1.04] text-foreground">
              <span>{parts[0]}</span>
              <br />
              <span className="text-primary">{parts[1]}</span>
              <br className="sm:hidden" />{" "}
              <span className="text-foreground/90 font-semibold text-3xl sm:text-4xl lg:text-4xl xl:text-[3.2rem]">
                {parts.slice(2).join(" ")}
              </span>
            </h1>
          </Blur>

          <Blur animate={!isLoading} delay={0.42}>
            <p className="mt-4 max-w-lg font-display text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary/90">
              {config.tagline}
            </p>
          </Blur>

          <Blur animate={!isLoading} delay={0.5}>
            <p className="mt-4 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-muted-foreground">
              {config.intro}
            </p>
          </Blur>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Box animate={!isLoading} delay={0.58}>
              <Button
                type="button"
                onClick={() => scrollToAsk()}
                className="gap-2.5 rounded-full pl-2 pr-5 py-5 text-sm font-semibold shadow-[0_10px_30px_-10px_rgba(245,158,11,0.55)]"
              >
                <span className="relative h-7 w-7 overflow-hidden rounded-full border border-primary-foreground/40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/character/neural-idle.webp"
                    alt=""
                    width={28}
                    height={28}
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 right-0 size-2 rounded-full bg-amber-300 ring-2 ring-primary" />
                </span>
                <span>Ask Gabriel AI</span>
              </Button>
            </Box>

            <Box animate={!isLoading} delay={0.65}>
              <Link
                href="/#work"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "cursor-can-hover gap-2 rounded-full border-border bg-card/65 px-5 py-5 text-sm font-semibold backdrop-blur-sm hover:border-primary/60 hover:text-primary"
                )}
              >
                <span>View selected work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Box>

            <Box animate={!isLoading} delay={0.72}>
              <Link
                href="/resume"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "cursor-can-hover gap-2 rounded-full border-border bg-card/65 px-5 py-5 text-sm font-semibold backdrop-blur-sm hover:border-primary/60 hover:text-primary"
                )}
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Résumé</span>
              </Link>
            </Box>

            <div className="flex items-center gap-2 ml-0 sm:ml-1">
              <Link
                href={config.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "cursor-can-hover rounded-full bg-card/65 backdrop-blur-sm hover:border-primary/60 hover:text-primary"
                )}
              >
                <SiGithub className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={config.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={cn(
                  buttonVariants({ variant: "outline", size: "icon" }),
                  "cursor-can-hover rounded-full bg-card/65 backdrop-blur-sm hover:border-primary/60 hover:text-primary"
                )}
              >
                <SiLinkedin className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Intentionally open for the floating 3D keyboard from KeyboardScene */}
        <div className="hidden md:block md:col-span-5" aria-hidden="true" />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
