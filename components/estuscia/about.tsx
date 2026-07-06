import Image from "next/image"
import { Building2, Eye, Target } from "lucide-react"

const pillars = [
  {
    icon: Eye,
    title: "Our Vision",
    desc: "A scam-free financial community where transparent services, education and opportunity live under one trusted platform.",
  },
  {
    icon: Target,
    title: "Our Mission",
    desc: "Make professional financial services accessible to everyone through responsible investing and technology.",
  },
  {
    icon: Building2,
    title: "The Ecosystem",
    desc: "A diversified group across finance, technology, media, e-commerce and fashion — each strengthening the others.",
  },
]

export function About() {
  return (
    <section id="about" className="border-t border-border bg-secondary/40 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-last overflow-hidden rounded-2xl border border-border shadow-lg lg:order-first">
            <Image
              src="/images/about-team.png"
              alt="Estuscia financial advisors reviewing investment performance together"
              width={720}
              height={540}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand">
              About Estuscia
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Wealth built on trust, not uncertainty
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Estuscia Group Pvt Ltd is the holding company overseeing a diversified ecosystem of
              businesses. We believe wealth creation should never depend on misinformation — it should be
              built on trust, education, professional management and long-term value creation.
            </p>

            <blockquote className="mt-6 rounded-xl border border-border bg-card p-5 text-pretty text-sm italic leading-relaxed text-card-foreground">
              &ldquo;Every successful ecosystem begins with one vision. Our ambition is to build India&apos;s
              most trusted financial ecosystem where transparency, innovation and investor confidence come
              together under one brand.&rdquo;
            </blockquote>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title} className="rounded-xl border border-border bg-card p-4">
                  <p.icon className="h-5 w-5 text-brand" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-semibold text-card-foreground">{p.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
