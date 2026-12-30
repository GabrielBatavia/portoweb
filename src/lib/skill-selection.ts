"use client";

import * as React from "react";
import type { Skill } from "@/data/constants";

let activeSkill: Skill | null = null;
const listeners = new Set<() => void>();

export function setSelectedSkill(skill: Skill | null) {
  if (activeSkill?.name === skill?.name) return;
  activeSkill = skill;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Skill | null {
  return activeSkill;
}

function getServerSnapshot(): Skill | null {
  return null;
}

export function useSelectedSkill(): Skill | null {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
