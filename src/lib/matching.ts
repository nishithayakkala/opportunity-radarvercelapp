import type { Opportunity, Profile } from "./data";

export type CheckStatus = "met" | "matched" | "missing";
export interface Check {
  label: string;
  status: CheckStatus;
}

const has = (list: string[], v: string) => list.some((x) => x.toLowerCase() === v.toLowerCase());

/** Eligibility checks. Never claims qualification — only reports what's met or missing. */
export function checkEligibility(o: Opportunity, p: Profile): Check[] {
  const checks: Check[] = [
    { label: `Level: ${o.levels.join(" / ")}`, status: o.levels.includes(p.level) ? "met" : "missing" },
  ];
  if (o.minCgpa !== undefined) {
    checks.push({ label: `Minimum CGPA ${o.minCgpa}`, status: p.cgpa >= o.minCgpa ? "met" : "missing" });
  }
  for (const s of o.skills) {
    checks.push({ label: `Skill: ${s}`, status: has(p.skills, s) ? "matched" : "missing" });
  }
  return checks;
}

/** Rule-based score 0–100 from skills, interests, level and eligibility. */
export function matchScore(o: Opportunity, p: Profile): number {
  const skillHits = o.skills.filter((s) => has(p.skills, s)).length;
  const skillPart = o.skills.length ? skillHits / o.skills.length : 0.5;
  const interestHits = o.interests.filter((s) => has(p.interests, s)).length;
  const interestPart = o.interests.length ? Math.min(1, interestHits / Math.min(2, o.interests.length)) : 0;
  const levelPart = o.levels.includes(p.level) ? 1 : 0;
  const cgpaPart = o.minCgpa === undefined || p.cgpa >= o.minCgpa ? 1 : 0;
  return Math.round(skillPart * 35 + interestPart * 35 + levelPart * 20 + cgpaPart * 10);
}

export function daysLeft(deadline: string, today = new Date()): number {
  const t = new Date(today.toISOString().slice(0, 10));
  return Math.round((new Date(deadline).getTime() - t.getTime()) / 86400000);
}
