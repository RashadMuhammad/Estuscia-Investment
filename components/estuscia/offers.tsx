"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight, Check, Sparkles } from "lucide-react"
import { ButtonLink } from "./button-link"
import { offers } from "@/lib/site-data"
import { cn } from "@/lib/utils"

export function Offers() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  function scrollBy(dir: number) {
    const el = scrollerRef.current
    if (!el) return
    const amount = Math.min(el.clientWidth * 0.85, 380)
    el.scrollBy({ left: dir * amount, behavior: "smooth" })
  }

  return (
    <section id="offers" className="border-t border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand">
              Offers running now
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Investment opportunities
            </h2>
            <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">
              Scroll through our current investment offers and pick the plan that fits your goals.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll offers left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll offers right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {offers.map((offer) => (
            <article
              key={offer.id}
              className={cn(
                "flex w-[300px] shrink-0 snap-start flex-col rounded-2xl border p-6 sm:w-[340px]",
                offer.featured
                  ? "border-brand bg-brand text-brand-foreground shadow-xl"
                  : "border-border bg-card text-card-foreground",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
                    offer.featured
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground",
                  )}
                >
                  {offer.featured && <Sparkles className="h-3.5 w-3.5" />}
                  {offer.badge}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold leading-snug">{offer.title}</h3>
              <p
                className={cn(
                  "mt-1 text-sm",
                  offer.featured ? "text-brand-foreground/80" : "text-muted-foreground",
                )}
              >
                {offer.highlight}
              </p>

              <p
                className={cn(
                  "mt-4 inline-flex w-fit rounded-lg px-3 py-1.5 text-sm font-bold",
                  offer.featured ? "bg-brand-foreground/15" : "bg-accent text-accent-foreground",
                )}
              >
                {offer.returns}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3">
                {offer.stats.map((s) => (
                  <div
                    key={s.label}
                    className={cn(
                      "rounded-lg p-3",
                      offer.featured ? "bg-brand-foreground/10" : "bg-secondary/60",
                    )}
                  >
                    <dt
                      className={cn(
                        "text-[11px] leading-tight",
                        offer.featured ? "text-brand-foreground/70" : "text-muted-foreground",
                      )}
                    >
                      {s.label}
                    </dt>
                    <dd className="mt-0.5 text-base font-bold">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 space-y-2">
                {offer.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm">
                    <Check
                      className={cn("h-4 w-4 shrink-0", offer.featured ? "text-accent" : "text-brand")}
                    />
                    {perk}
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="#contact"
                variant={offer.featured ? "secondary" : "default"}
                className="mt-6 w-full"
              >
                Apply Now
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
