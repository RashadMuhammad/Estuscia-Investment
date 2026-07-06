import { ShieldCheck, FileText, Download } from "lucide-react"
import { ButtonLink } from "./button-link"
import { securityItems } from "@/lib/site-data"

const documents = [
  "Certificate of Incorporation",
  "MOA & AOA",
  "PAN & GST",
  "MSME Certificate",
  "ISO Certification",
  "Investment Agreement",
]

export function Security() {
  return (
    <section id="security" className="border-t border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand">
              <ShieldCheck className="h-4 w-4" />
              Security &amp; compliance
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A trusted partner in wealth creation
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              We operate with full statutory documentation and dedicated legal, compliance and risk teams —
              so your investment is protected at every step.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {securityItems.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-card p-4">
                  <h3 className="text-sm font-semibold text-card-foreground">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="documents" className="rounded-2xl border border-border bg-secondary/40 p-6 sm:p-8">
            <h3 className="text-xl font-bold text-foreground">Documents &amp; downloads</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Transparency you can verify. Request access to our official documents and policies.
            </p>
            <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-card">
              {documents.map((doc) => (
                <li key={doc} className="flex items-center justify-between gap-3 px-4 py-3">
                  <span className="flex items-center gap-3 text-sm font-medium text-card-foreground">
                    <FileText className="h-4 w-4 text-brand" />
                    {doc}
                  </span>
                  <ButtonLink
                    href="#contact"
                    variant="ghost"
                    size="icon"
                    aria-label={`Request ${doc}`}
                  >
                    <Download className="h-4 w-4" />
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
