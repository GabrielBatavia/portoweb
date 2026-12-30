"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { links } from "./config";
import { useAssistant } from "@/components/assistant/assistant-provider";

interface HeaderProps {
  loader?: boolean;
  githubStars?: React.ReactNode;
}

const Header = ({ githubStars }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const { scrollToAsk } = useAssistant();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        styles.header,
        "fixed inset-x-0 top-0 z-[1000] border-b transition-[background-color,border-color,box-shadow] duration-200 ease-out",
        isActive
          ? "border-border/80 bg-background/95 shadow-[0_12px_36px_-16px_rgba(0,0,0,0.75)]"
          : scrolled
            ? "border-border/75 bg-background/90 shadow-[0_8px_28px_-14px_rgba(0,0,0,0.65)]"
            : "border-border/35 bg-background/75"
      )}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
    >
      <div
        className={cn(
          styles.bar,
          "mx-auto flex max-w-7xl items-center justify-between gap-4"
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 py-0.5"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <span>Gabriel B. X.</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium normal-case text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1.5 py-1"
            >
              {item.title}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => scrollToAsk()}
            className="inline-flex items-center gap-1.5 rounded-full border border-primary/45 bg-primary/10 px-3 py-1.5 text-xs font-semibold normal-case text-primary hover:bg-primary/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Ask AI</span>
          </button>
          <Link
            href="/resume"
            className="inline-flex items-center rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold normal-case text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Résumé
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToAsk()}
            aria-label="Ask Gabriel AI"
            className="inline-flex lg:hidden items-center gap-1 rounded-full border border-primary/45 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary"
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>AI</span>
          </button>
          <FunnyThemeToggle className="w-8 h-8 hidden md:flex" />
          {githubStars}
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            aria-label={isActive ? "Close menu" : "Open menu"}
            aria-expanded={isActive}
            className={cn(
              styles.el,
              "m-0 p-2 h-8 bg-transparent flex items-center justify-center"
            )}
          >
            <div className="relative hidden md:flex items-center text-xs normal-case">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p
                variants={opacity}
                animate={isActive ? "open" : "closed"}
              >
                Close
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            ></div>
          </Button>
        </div>
      </div>

      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        onClick={() => setIsActive(false)}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
