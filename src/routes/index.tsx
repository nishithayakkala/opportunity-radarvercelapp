import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CATEGORIES, LEVELS, OPPORTUNITIES, type Level } from "@/lib/data";
import { matchScore } from "@/lib/matching";
import { update, useStore } from "@/lib/store";
import { OppCard } from "@/components/OppCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OpportunityRadar — Your personalised opportunity feed" },
      { name: "description", content: "Discover internships, hackathons and scholarships ranked for your skills and interests." },
      { property: "og:title", content: "OpportunityRadar — Your personalised opportunity feed" },
      { property: "og:description", content: "Discover internships, hackathons and scholarships ranked for your skills and interests." },
    ],
  }),
  component: Feed,
});

const split = (v: string) => v.split(",").map((s) => s.trim()).filter(Boolean);

function Feed() {
  const { profile, saved } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const list = useMemo(
    () =>
      OPPORTUNITIES.filter((o) => cat === "All" || o.category === cat)
        .filter((o) => !verifiedOnly || o.verified)
        .filter((o) => (o.title + o.organiser + o.skills.join(" ")).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => matchScore(b, profile) - matchScore(a, profile)),
    [q, cat, verifiedOnly, profile],
  );

  const setProfile = (patch: Partial<typeof profile>) => update((s) => ({ ...s, profile: { ...s.profile, ...patch } }));

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[280px_1fr]">
      <aside className="card-surface h-fit space-y-4 p-5">
        <h2 className="font-display text-lg font-semibold">Your profile</h2>
        <label className="field">Level
          <select value={profile.level} onChange={(e) => setProfile({ level: e.target.value as Level })}>
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className="field">CGPA
          <input type="number" step="0.1" min="0" max="10" value={profile.cgpa} onChange={(e) => setProfile({ cgpa: Number(e.target.value) })} />
        </label>
        <label className="field">Skills (comma separated)
          <input defaultValue={profile.skills.join(", ")} key={"s" + profile.skills.join()} onBlur={(e) => setProfile({ skills: split(e.target.value) })} />
        </label>
        <label className="field">Interests
          <input defaultValue={profile.interests.join(", ")} key={"i" + profile.interests.join()} onBlur={(e) => setProfile({ interests: split(e.target.value) })} />
        </label>
        <p className="text-xs text-muted-foreground">Your feed re-ranks as you edit.</p>
      </aside>

      <section className="space-y-6">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight">Every opportunity, <span className="text-primary">one radar.</span></h1>
          <p className="mt-2 text-muted-foreground">Ranked by how well each one fits you.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input className="input-base flex-1 min-w-[200px]" placeholder="Search title, organiser, skill…" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} /> Verified only
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={c === cat ? "pill pill-active" : "pill"}>{c}</button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((o) => <OppCard key={o.id} o={o} profile={profile} saved={saved.includes(o.id)} />)}
        </div>
        {list.length === 0 && <p className="text-muted-foreground">No opportunities match those filters.</p>}
      </section>
    </div>
  );
}
