"use client"

import { useMemo, useState } from "react"
import { Calculator as CalcIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const planOptions = [
  { id: "starter", label: "Starter · 30 Days", months: 1, totalReturnPct: 50, min: 10000 },
  { id: "confidence", label: "Short Term · 40 Days", months: 1.33, totalReturnPct: 10, min: 100000 },
  { id: "growth", label: "Growth · 5 Months", months: 5, totalReturnPct: 50, min: 100000 },
  { id: "premium", label: "Premium · 8 Months", months: 8, totalReturnPct: 82, min: 100000 },
]

function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export function Calculator() {
  const [amount, setAmount] = useState(100000)
  const [planId, setPlanId] = useState(planOptions[2].id)

  const plan = planOptions.find((p) => p.id === planId) ?? planOptions[0]

  const { profit, total, monthly } = useMemo(() => {
    const profit = (amount * plan.totalReturnPct) / 100
    const total = amount + profit
    const monthly = profit / plan.months
    return { profit, total, monthly }
  }, [amount, plan])

  const belowMin = amount < plan.min

  return (
    <section id="calculator" className="border-t border-border bg-secondary/40 py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand">
            <CalcIcon className="h-4 w-4" />
            Investment calculator
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Estimate your returns
          </h2>
        </div>

        <div className="mt-10 grid gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <label htmlFor="amount" className="text-sm font-medium text-card-foreground">
                Investment amount
              </label>
              <div className="mt-2 flex items-center rounded-lg border border-border bg-background px-3">
                <span className="text-muted-foreground">₹</span>
                <input
                  id="amount"
                  type="number"
                  min={0}
                  step={5000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value) || 0)}
                  className="w-full bg-transparent py-3 pl-2 text-lg font-semibold text-foreground outline-none"
                />
              </div>
              <input
                type="range"
                min={10000}
                max={2000000}
                step={5000}
                value={Math.min(amount, 2000000)}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="mt-3 w-full accent-[var(--brand)]"
                aria-label="Investment amount slider"
              />
              {belowMin && (
                <p className="mt-2 text-xs text-destructive">
                  Minimum for this plan is {formatINR(plan.min)}.
                </p>
              )}
            </div>

            <div>
              <span className="text-sm font-medium text-card-foreground">Select plan</span>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {planOptions.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlanId(p.id)}
                    className={cn(
                      "rounded-lg border px-3 py-2.5 text-left text-sm font-medium transition-colors",
                      p.id === planId
                        ? "border-brand bg-brand text-brand-foreground"
                        : "border-border bg-background text-foreground hover:bg-secondary",
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-border bg-secondary/60 p-6">
            <p className="text-sm text-muted-foreground">Estimated total value</p>
            <p className="mt-1 text-4xl font-extrabold text-brand">{formatINR(total)}</p>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted-foreground">Total profit</dt>
                <dd className="font-semibold text-foreground">{formatINR(profit)}</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-3">
                <dt className="text-muted-foreground">Est. monthly payout</dt>
                <dd className="font-semibold text-foreground">{formatINR(monthly)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Profit share</dt>
                <dd className="font-semibold text-foreground">{plan.totalReturnPct}%</dd>
              </div>
            </dl>

            <p className="mt-5 text-pretty text-xs leading-relaxed text-muted-foreground">
              Figures are illustrative estimates based on selected plan terms and are not a guarantee of
              returns. Final terms are defined in your investment agreement.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
