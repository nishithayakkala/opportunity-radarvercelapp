import { Link } from "@tanstack/react-router";
import { BadgeCheck, Bookmark, CalendarClock, MapPin } from "lucide-react";
import type { Opportunity, Profile } from "@/lib/data";
import { daysLeft, matchScore } from "@/lib/matching";
import { toggleSaved } from "@/lib/store";
import { MatchRing } from "./MatchRing";

export function OppCard({ o, profile, saved, index = 0 }: { o: Opportunity; profile: Profile; saved: boolean; index?: number }) {
  const days = daysLeft(o.deadline);
  const score = matchScore(o, profile);
  const mine = new Set(profile.skills.map((s) => s.toLowerCase()));
  const urgency = days < 0 ? 0 : Math.max(4, 100 - (days / 60) * 100);
  return (
    <article className="card-surface card-lift group relative flex flex-col gap-4 p-5 animate-rise" style={{ animationDelay: `${index * 45}ms` }}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <span className="chip">{o.category}</span>
          <Link to="/opportunity/$id" params={{ id: o.id }} className="block font-display text-lg font-semibold leading-snug after:absolute after:inset-0 group-hover:text-primary">
            {o.title}
          </Link>
        </div>
        <MatchRing value={score} />
      </div>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1">{o.organiser}{o.verified && <BadgeCheck className="h-4 w-4 text-primary" />}</span>
        <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{o.location}</span>
      </p>
      <div className="flex flex-wrap gap-1.5">
        {o.skills.map((s) => (
          <span key={s} className={mine.has(s.toLowerCase()) ? "tag tag-hit" : "tag"}>{s}</span>
        ))}
      </div>
      <div className="mt-auto space-y-2 pt-1">
        <div className="h-1 overflow-hidden rounded-full bg-muted">
          <div className={days <= 7 ? "h-full bg-warning" : "h-full bg-primary/60"} style={{ width: `${urgency}%` }} />
        </div>
        <div className="flex items-center justify-between">
          <span className={`inline-flex items-center gap-1.5 text-sm ${days >= 0 && days <= 7 ? "font-medium text-warning" : "text-muted-foreground"}`}>
            <CalendarClock className="h-4 w-4" />
            {days < 0 ? "Closed" : `${days} day${days === 1 ? "" : "s"} left`}
          </span>
          <button
            onClick={() => toggleSaved(o.id)}
            aria-pressed={saved}
            aria-label={saved ? "Remove from saved" : "Save"}
            className={`relative z-10 grid h-9 w-9 place-items-center rounded-full border transition ${saved ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary hover:text-primary"}`}
          >
            <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
