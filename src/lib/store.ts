import { useSyncExternalStore } from "react";
import type { Profile } from "./data";

export type AppStatus = "Not Applied" | "Applied" | "Shortlisted" | "Rejected";
export const STATUSES: AppStatus[] = ["Not Applied", "Applied", "Shortlisted", "Rejected"];

interface State {
  profile: Profile;
  saved: string[];
  apps: Record<string, { status: AppStatus; notes: string }>;
}

const DEFAULT: State = {
  profile: { name: "Student", level: "Undergraduate", cgpa: 7.5, skills: ["React", "Python", "JavaScript"], interests: ["Web", "AI"] },
  saved: [],
  apps: {},
};

const KEY = "opportunity-radar";
let state: State = DEFAULT;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT, ...JSON.parse(raw) };
  } catch {}
}

export function update(fn: (s: State) => State) {
  load();
  state = fn(state);
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

export function useStore(): State {
  return useSyncExternalStore(
    (l) => {
      load();
      listeners.add(l);
      l();
      return () => listeners.delete(l);
    },
    () => state,
    () => DEFAULT,
  );
}

export const toggleSaved = (id: string) =>
  update((s) => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] }));

export const setApp = (id: string, patch: Partial<{ status: AppStatus; notes: string }>) =>
  update((s) => ({ ...s, apps: { ...s.apps, [id]: { status: "Not Applied", notes: "", ...s.apps[id], ...patch } } }));
