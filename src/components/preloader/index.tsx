"use client";

import {
  useState,
  createContext,
  ReactNode,
  useContext,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import gsap from "gsap";
import Loader from "./loader";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};

const INITIAL: PreloaderContextType = {
  isLoading: false,
  loadingPercent: 100,
  bypassLoading: () => {},
};

export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

export const usePreloader = () => {
  const context = useContext(preloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
};

const LOADING_TIME = 1.65;

function Preloader({ children, disabled = false }: { children: ReactNode; disabled?: boolean }) {
  const pathname = usePathname();
  const skip = disabled || pathname?.startsWith("/resume");
  const { disable3D, ready: perfReady } = usePerfProfile();

  const [isLoading, setIsLoading] = useState(!skip);
  const [loadingPercent, setLoadingPercent] = useState(skip ? 100 : 0);
  const loadingTween = useRef<gsap.core.Tween | null>(null);
  const percentRef = useRef({ value: 0 });

  const bypassLoading = useCallback(() => {
    loadingTween.current?.progress(0.99).kill();
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (perfReady && disable3D) bypassLoading();
  }, [perfReady, disable3D, bypassLoading]);

  useEffect(() => {
    if (skip) return;
    loadingTween.current = gsap.to(percentRef.current, {
      value: 100,
      duration: LOADING_TIME,
      ease: "slow(0.7,0.7,false)",
      onUpdate: () => {
        setLoadingPercent(percentRef.current.value);
      },
      onComplete: () => {
        setIsLoading(false);
      },
    });
    return () => {
      loadingTween.current?.kill();
    };
  }, [skip]);

  return (
    <preloaderContext.Provider
      value={{ isLoading, bypassLoading, loadingPercent }}
    >
      <AnimatePresence mode="wait">{isLoading && <Loader />}</AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
