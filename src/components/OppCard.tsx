import { Link } from "@tanstack/react-router";
import type { Opportunity, Profile } from "@/lib/data";
import { daysLeft, matchScore } from "@/lib/matching";
import { toggleSaved } from "@/lib/store";

export function OppCard({ o, profile, saved }: { o: Opportunity; profile: Profile; saved: boolean }) {
  const days = daysLeft(o.deadline);
  const score = matchScore(o, profile);
  return (
    <article className="card-surface flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="chip">{o.category}</span>
        <span className="font-display text-sm font-semibold text-primary">{score}% match</span>
      </div>
      <Link to="/opportunity/$id" params={{ id: o.id }} className="font-display text-lg font-semibold leading-tight hover:text-primary">
        {o.title}
      </Link>
      <p className="text-sm text-muted-foreground">
        {o.organiser} · {o.location} {o.verified && <span className="text-primary">✓ Verified</span>}
      </p>
      <div className="mt-auto flex items-center justify-between pt-2">
        <span className={days <= 7 ? "text-sm font-medium text-warning" : "text-sm text-muted-foreground"}>
          {days < 0 ? "Closed" : `${days} day${days === 1 ? "" : "s"} left`}
        </span>
        <button onClick={() => toggleSaved(o.id)} className="text-sm font-medium text-foreground hover:text-primary">
          {saved ? "★ Saved" : "☆ Save"}
        </button>
      </div>
    </article>
  );
}
