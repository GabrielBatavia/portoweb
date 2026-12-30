"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

const SectionWrapper = ({
  id,
  className,
  children,
  ...props
}: SectionWrapperProps) => {
  const { reducedMotion } = usePerfProfile();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.88, 1],
    [0.75, 1, 1, 0.75]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.12, 0.88, 1],
    [0.97, 1, 1, 0.97]
  );

  const isHero = id === "hero";

  return (
    <section
      id={id}
      ref={containerRef}
      className={cn("relative", className)}
      {...props}
    >
      <motion.div
        style={{
          opacity: reducedMotion || isHero ? 1 : opacity,
          scale: reducedMotion || isHero ? 1 : scale,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
