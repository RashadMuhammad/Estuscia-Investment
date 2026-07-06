"use client"

import { useState } from "react"
import { Mail, MapPin, Phone, MessageCircle, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { company } from "@/lib/site-data"

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="border-t border-border bg-secondary/40 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand">
              Get in touch
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Start your investment journey today
            </h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              Speak with our team to find the plan that fits your goals. Limited slots available for the
              inauguration offer.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={company.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">Call us</span>
                  <span className="block font-semibold text-card-foreground">{company.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">Email us</span>
                  <span className="block font-semibold text-card-foreground">{company.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">Visit us</span>
                  <span className="block font-semibold text-card-foreground">{company.address}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-brand" />
                <h3 className="mt-4 text-xl font-bold text-card-foreground">Thank you!</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Your request has been received. Our investment team will reach out to you shortly.
                </p>
                <Button className="mt-6" variant="outline" onClick={() => setSubmitted(false)}>
                  Send another request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-card-foreground">Request a callback</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" name="name" placeholder="Your name" required />
                  <Field label="Phone" name="phone" type="tel" placeholder="Phone number" required />
                </div>
                <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
                <div>
                  <label htmlFor="msg" className="text-sm font-medium text-card-foreground">
                    Message
                  </label>
                  <textarea
                    id="msg"
                    name="message"
                    rows={4}
                    placeholder="Which plan are you interested in?"
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  <MessageCircle className="h-4 w-4" />
                  Submit request
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-card-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </div>
  )
}
