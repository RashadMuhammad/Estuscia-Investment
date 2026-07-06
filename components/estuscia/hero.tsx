import Image from "next/image"
import { ArrowRight, ShieldCheck, TrendingUp, Users } from "lucide-react"
import { ButtonLink } from "./button-link"

const stats = [
  { icon: TrendingUp, value: "Up to 82%", label: "Profit share" },
  { icon: Users, value: "6 Tiers", label: "Membership programs" },
  { icon: ShieldCheck, value: "100%", label: "Agreement backed" },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            Trusted investment ecosystem
          </span>
          <h1 className="mt-5 text-pretty font-sans text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Smart Investments,{" "}
            <span className="text-brand">Stronger Futures.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Estuscia Capital builds India&apos;s most trusted financial ecosystem where transparency,
            technology, and professional management come together to grow your wealth with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#offers" size="lg">
              Explore Offers
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#calculator" size="lg" variant="outline">
              Calculate Returns
            </ButtonLink>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <s.icon className="h-5 w-5 text-brand" aria-hidden="true" />
                <dt className="mt-2 text-xl font-bold text-foreground sm:text-2xl">{s.value}</dt>
                <dd className="text-xs text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image
              src="/images/hero-finance.png"
              alt="Illustration of a rising financial growth chart over a modern city skyline"
              width={720}
              height={720}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-border bg-card p-4 shadow-lg sm:block">
            <p className="text-xs text-muted-foreground">Monthly returns</p>
            <p className="text-2xl font-bold text-brand">+10.25%</p>
          </div>
          <div className="absolute -right-3 top-6 hidden rounded-xl border border-border bg-accent px-4 py-3 shadow-lg sm:block">
            <p className="text-xs font-semibold text-accent-foreground">Inauguration offer</p>
            <p className="text-lg font-bold text-accent-foreground">Live now</p>
          </div>
        </div>
      </div>
    </section>
  )
}
