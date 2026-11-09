import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { OPPORTUNITIES } from "@/lib/data";
import { checkEligibility, daysLeft, matchScore } from "@/lib/matching";
import { MatchRing } from "@/components/MatchRing";
import { setApp, STATUSES, toggleSaved, useStore, type AppStatus } from "@/lib/store";

export const Route = createFileRoute("/opportunity/$id")({
  loader: ({ params }) => {
    const o = OPPORTUNITIES.find((x) => x.id === params.id);
    if (!o) throw notFound();
    return o;
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.title} — OpportunityRadar` : "Unavailable — OpportunityRadar";
    const desc = loaderData?.description ?? "Opportunity details";
    return { meta: [{ title: t }, { name: "description", content: desc }, { property: "og:title", content: t }, { property: "og:description", content: desc }] };
  },
  component: Detail,
});

const statusStyle = { met: "text-primary", matched: "text-primary", missing: "text-warning" } as const;

function Detail() {
  const o = Route.useLoaderData();
  const { profile, saved, apps } = useStore();
  const app = apps[o.id] ?? { status: "Not Applied" as AppStatus, notes: "" };
  const days = daysLeft(o.deadline);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 animate-rise">
      <Link to="/" className="text-sm text-muted-foreground hover:text-primary">← Back to feed</Link>
      <div className="space-y-2">
        <span className="chip">{o.category}</span>
        <h1 className="font-display text-3xl font-bold">{o.title}</h1>
        <p className="text-muted-foreground">{o.organiser} · {o.location} · Closes {o.deadline} ({days < 0 ? "closed" : `${days} days left`})</p>
        <p className={o.verified ? "text-sm text-primary" : "text-sm text-warning"}>{o.verified ? "✓ Verified by admins" : "Not yet verified — double-check details"}</p>
      </div>
      <p>{o.description}</p>

      <div className="card-surface space-y-3 p-5">
        <div className="flex items-center gap-4">
          <MatchRing value={matchScore(o, profile)} size={72} />
          <div className="flex-1">
            <h2 className="font-display font-semibold">Eligibility check</h2>
            {(() => { const c = checkEligibility(o, profile); const ok = c.filter((x) => x.status !== "missing").length; return (
              <>
                <p className="text-sm text-muted-foreground">{ok} of {c.length} requirements met</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary transition-all" style={{ width: `${(ok / c.length) * 100}%` }} /></div>
              </>
            ); })()}
          </div>
        </div>
        <ul className="space-y-1 text-sm">
          {checkEligibility(o, profile).map((c) => (
            <li key={c.label} className="flex justify-between"><span>{c.label}</span><span className={statusStyle[c.status]}>{c.status === "met" ? "Met" : c.status === "matched" ? "Matched" : "Missing"}</span></li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">This is a guide only — always confirm criteria with the organiser.</p>
      </div>

      <div className="card-surface space-y-3 p-5">
        <h2 className="font-display font-semibold">Your application</h2>
        <div className="flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <button key={s} onClick={() => setApp(o.id, { status: s })} className={app.status === s ? "pill pill-active" : "pill"}>{s}</button>
          ))}
        </div>
        <textarea className="input-base min-h-24 w-full" placeholder="Notes…" defaultValue={app.notes} key={app.notes} onBlur={(e) => setApp(o.id, { notes: e.target.value })} />
      </div>

      <div className="flex gap-3">
        <a href={o.link} target="_blank" rel="noreferrer" className="btn-primary">Visit official page</a>
        <button onClick={() => toggleSaved(o.id)} className="pill">{saved.includes(o.id) ? "★ Saved" : "☆ Save"}</button>
      </div>
    </div>
  );
}
