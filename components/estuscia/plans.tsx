import { Check, Download } from "lucide-react"
import { ButtonLink } from "./button-link"
import { plans } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function Plans() {
  return (
    <section id="plans" className="border-t border-border bg-secondary/40 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand">
            Investment plans
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Choose a plan that grows with you
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Every plan is backed by a transparent investment agreement you can download and review.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border p-6",
                plan.featured
                  ? "border-brand bg-card shadow-xl ring-2 ring-brand"
                  : "border-border bg-card",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-brand-foreground">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-bold text-card-foreground">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-brand">{plan.totalReturn}</span>
                <span className="text-sm text-muted-foreground">total return</span>
              </div>

              <dl className="mt-6 space-y-3 border-y border-border py-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Minimum</dt>
                  <dd className="font-semibold text-card-foreground">{plan.minimum}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Duration</dt>
                  <dd className="font-semibold text-card-foreground">{plan.duration}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Monthly return</dt>
                  <dd className="font-semibold text-card-foreground">{plan.monthlyReturn}</dd>
                </div>
              </dl>

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-card-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2">
                <ButtonLink href="#contact" variant={plan.featured ? "default" : "outline"}>
                  Apply Now
                </ButtonLink>
                <ButtonLink href="#documents" variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                  Agreement
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
