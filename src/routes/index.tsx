import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles, Target, Timer, X } from "lucide-react";
import { CATEGORIES, LEVELS, OPPORTUNITIES, type Level } from "@/lib/data";
import { daysLeft, matchScore } from "@/lib/matching";
import { update, useStore } from "@/lib/store";
import { OppCard } from "@/components/OppCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OpportunityRadar — Your personalised opportunity feed" },
      { name: "description", content: "Discover internships, hackathons and scholarships ranked for your skills and interests." },
      { property: "og:title", content: "OpportunityRadar — Your personalised opportunity feed" },
      { property: "og:description", content: "Discover internships, hackathons and scholarships ranked for your skills and interests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Feed,
});

type Sort = "match" | "deadline";

function TagInput({ label, values, onChange }: { label: string; values: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const v = draft.trim().replace(/,$/, "");
    if (v && !values.some((x) => x.toLowerCase() === v.toLowerCase())) onChange([...values, v]);
    setDraft("");
  };
  return (
    <div className="field">
      {label}
      <div className="flex flex-wrap gap-1.5 rounded-md border border-input bg-muted p-2">
        {values.map((v) => (
          <span key={v} className="tag tag-hit inline-flex items-center gap-1">
            {v}
            <button onClick={() => onChange(values.filter((x) => x !== v))} aria-label={`Remove ${v}`}><X className="h-3 w-3" /></button>
          </span>
        ))}
        <input
          className="min-w-[80px] flex-1 !border-0 !bg-transparent !p-1 text-sm outline-none"
          placeholder="Add + Enter"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); add(); } }}
          onBlur={add}
        />
      </div>
    </div>
  );
}

function Feed() {
  const { profile, saved } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("match");

  const list = useMemo(
    () =>
      OPPORTUNITIES.filter((o) => cat === "All" || o.category === cat)
        .filter((o) => !verifiedOnly || o.verified)
        .filter((o) => (o.title + o.organiser + o.skills.join(" ")).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => (sort === "match" ? matchScore(b, profile) - matchScore(a, profile) : a.deadline.localeCompare(b.deadline))),
    [q, cat, verifiedOnly, profile, sort],
  );

  const strong = OPPORTUNITIES.filter((o) => matchScore(o, profile) >= 70).length;
  const closing = OPPORTUNITIES.filter((o) => { const d = daysLeft(o.deadline); return d >= 0 && d <= 7; }).length;
  const setProfile = (patch: Partial<typeof profile>) => update((s) => ({ ...s, profile: { ...s.profile, ...patch } }));
  const counts = (c: string) => (c === "All" ? OPPORTUNITIES.length : OPPORTUNITIES.filter((o) => o.category === c).length);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16">
      <section className="relative py-12 md:py-16">
        <div className="grid-glow pointer-events-none absolute inset-0 -z-10" />
        <p className="chip mb-4 inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Personalised for {profile.level.toLowerCase()} students</p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Every opportunity, <span className="text-gradient">one radar.</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">Internships, hackathons and scholarships — ranked by how well each one fits you.</p>
        <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
          {[
            { icon: Target, n: OPPORTUNITIES.length, l: "Open listings" },
            { icon: Sparkles, n: strong, l: "Strong matches" },
            { icon: Timer, n: closing, l: "Closing this week" },
          ].map(({ icon: I, n, l }) => (
            <div key={l} className="card-surface glass p-4">
              <I className="mb-2 h-4 w-4 text-primary" />
              <p className="font-display text-2xl font-bold">{n}</p>
              <p className="text-xs text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[290px_1fr]">
        <aside className="card-surface h-fit space-y-4 p-5 lg:sticky lg:top-24">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-semibold">Your profile</h2>
          </div>
          <label className="field">Level
            <select value={profile.level} onChange={(e) => setProfile({ level: e.target.value as Level })}>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
          <label className="field">
            <span className="flex justify-between">CGPA <span className="font-display font-semibold text-foreground">{profile.cgpa.toFixed(1)}</span></span>
            <input type="range" step="0.1" min="0" max="10" value={profile.cgpa} onChange={(e) => setProfile({ cgpa: Number(e.target.value) })} className="range" />
          </label>
          <TagInput label="Skills" values={profile.skills} onChange={(skills) => setProfile({ skills })} />
          <TagInput label="Interests" values={profile.interests} onChange={(interests) => setProfile({ interests })} />
          <p className="text-xs text-muted-foreground">Your feed re-ranks instantly as you edit.</p>
        </aside>

        <section className="min-w-0 space-y-5">
          <div className="card-surface glass sticky top-[4.5rem] z-20 space-y-3 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input className="input-base w-full !pl-9" placeholder="Search title, organiser, skill…" value={q} onChange={(e) => setQ(e.target.value)} />
              </div>
              <div className="flex rounded-full border border-border p-0.5 text-sm">
                {(["match", "deadline"] as Sort[]).map((s) => (
                  <button key={s} onClick={() => setSort(s)} className={`rounded-full px-3 py-1.5 transition ${sort === s ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                    {s === "match" ? "Best match" : "Deadline"}
                  </button>
                ))}
              </div>
              <label className="flex cursor-pointer items-center gap-2 px-2 text-sm">
                <input type="checkbox" className="accent-[var(--color-primary)]" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} /> Verified
              </label>
            </div>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {["All", ...CATEGORIES].map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`${c === cat ? "pill pill-active" : "pill"} shrink-0 whitespace-nowrap`}>
                  {c} <span className="ml-1 opacity-60">{counts(c)}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground">{list.length} result{list.length === 1 ? "" : "s"}</p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((o, i) => <OppCard key={o.id} index={i} o={o} profile={profile} saved={saved.includes(o.id)} />)}
          </div>
          {list.length === 0 && (
            <div className="card-surface grid place-items-center gap-3 p-12 text-center">
              <Search className="h-8 w-8 text-muted-foreground" />
              <p className="font-display text-lg font-semibold">Nothing on the radar</p>
              <p className="text-sm text-muted-foreground">Try a different search or category.</p>
              <button className="pill" onClick={() => { setQ(""); setCat("All"); setVerifiedOnly(false); }}>Clear filters</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
