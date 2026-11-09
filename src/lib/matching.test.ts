import { describe, expect, it } from "vitest";
import { OPPORTUNITIES, type Profile } from "./data";
import { checkEligibility, matchScore } from "./matching";

const p: Profile = { name: "x", level: "Undergraduate", cgpa: 6, skills: ["React"], interests: ["Web"] };
const intern = OPPORTUNITIES.find((o) => o.id === "1")!;

describe("matching", () => {
  it("flags CGPA below minimum as missing", () => {
    expect(checkEligibility(intern, p).find((c) => c.label.startsWith("Minimum"))?.status).toBe("missing");
  });
  it("marks owned skill as matched", () => {
    expect(checkEligibility(intern, p).find((c) => c.label === "Skill: React")?.status).toBe("matched");
  });
  it("scores higher with more matching skills", () => {
    expect(matchScore(intern, { ...p, skills: ["React", "JavaScript", "CSS"] })).toBeGreaterThan(matchScore(intern, p));
  });
});
