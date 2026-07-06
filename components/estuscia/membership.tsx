import { Check, Crown } from "lucide-react"
import { memberships } from "@/lib/site-data"

export function Membership() {
  return (
    <section id="membership" className="border-t border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand">
            Membership programs
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Exclusive tiers, exclusive benefits
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Every membership includes priority support, investment limits, premium services and a digital
            membership card.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {memberships.map((m) => (
            <div
              key={m.name}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  <Crown className="h-3.5 w-3.5 text-brand" />
                  {m.tier}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-card-foreground">{m.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{m.description}</p>
              <ul className="mt-5 space-y-2">
                {m.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm text-card-foreground">
                    <Check className="h-4 w-4 shrink-0 text-brand" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
