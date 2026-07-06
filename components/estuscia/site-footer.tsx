import { Mail, Phone, MapPin } from "lucide-react"
import { Logo } from "./logo"
import { company, navLinks } from "@/lib/site-data"

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Membership", href: "#membership" },
  { label: "Security", href: "#security" },
  { label: "Documents", href: "#documents" },
]

const legalLinks = [
  { label: "Investment Agreement", href: "#documents" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Risk Disclosure", href: "#" },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              Building India&apos;s most trusted financial ecosystem through transparency, technology and
              professional wealth management.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">A unit of {company.group}</p>
          </div>

          <FooterCol title="Quick Links" links={navLinks} />
          <FooterCol title="Company" links={companyLinks} />

          <div>
            <h3 className="text-sm font-semibold text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <a href={company.phoneHref} className="hover:text-foreground">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <a href={`mailto:${company.email}`} className="break-all hover:text-foreground">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {company.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-xs text-muted-foreground hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label + l.href}>
            <a href={l.href} className="text-sm text-muted-foreground hover:text-foreground">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
