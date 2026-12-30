"use client";

import { useCallback } from "react";

export function useKeyboardCounts() {
  const recordPress = useCallback((_skill: string) => {
    // Shared realtime press counter is disabled in v1 static build.
  }, []);

  return {
    counts: {} as Record<string, number>,
    total: 0,
    available: false,
    recordPress,
  };
}
