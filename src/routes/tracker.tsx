import { createFileRoute, Link } from "@tanstack/react-router";
import { OPPORTUNITIES } from "@/lib/data";
import { daysLeft } from "@/lib/matching";
import { STATUSES, useStore } from "@/lib/store";

export const Route = createFileRoute("/tracker")({
  head: () => ({
    meta: [
      { title: "Tracker — OpportunityRadar" },
      { name: "description", content: "Deadlines closing this week, saved opportunities and application statuses." },
      { property: "og:title", content: "Tracker — OpportunityRadar" },
      { property: "og:description", content: "Deadlines closing this week, saved opportunities and application statuses." },
    ],
  }),
  component: Tracker,
});

function Tracker() {
  const { saved, apps } = useStore();
  const soon = OPPORTUNITIES.filter((o) => { const d = daysLeft(o.deadline); return d >= 0 && d <= 7; }).sort((a, b) => a.deadline.localeCompare(b.deadline));
  const tracked = OPPORTUNITIES.filter((o) => saved.includes(o.id) || apps[o.id]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <h1 className="font-display text-4xl font-bold">Your tracker</h1>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-warning">Closing in the next 7 days</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {soon.map((o) => (
            <Link key={o.id} to="/opportunity/$id" params={{ id: o.id }} className="card-surface block p-4 hover:border-primary">
              <p className="font-display font-semibold">{o.title}</p>
              <p className="text-sm text-warning">{daysLeft(o.deadline)} days left · {o.deadline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Saved & applications</h2>
        {tracked.length === 0 ? (
          <p className="text-muted-foreground">Nothing yet — save an opportunity or set a status from its page.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-4">
            {STATUSES.map((s) => (
              <div key={s} className="card-surface space-y-2 p-4">
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">{s}</h3>
                {tracked.filter((o) => (apps[o.id]?.status ?? "Not Applied") === s).map((o) => (
                  <Link key={o.id} to="/opportunity/$id" params={{ id: o.id }} className="block rounded-md bg-muted p-3 text-sm hover:text-primary">
                    {o.title}
                    {apps[o.id]?.notes && <span className="mt-1 block text-xs text-muted-foreground">{apps[o.id]?.notes}</span>}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
