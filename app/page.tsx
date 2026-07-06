import { SiteHeader } from "@/components/estuscia/site-header"
import { Hero } from "@/components/estuscia/hero"
import { About } from "@/components/estuscia/about"
import { Offers } from "@/components/estuscia/offers"
import { Plans } from "@/components/estuscia/plans"
import { Membership } from "@/components/estuscia/membership"
import { Process } from "@/components/estuscia/process"
import { Security } from "@/components/estuscia/security"
import { Calculator } from "@/components/estuscia/calculator"
import { Faq } from "@/components/estuscia/faq"
import { Contact } from "@/components/estuscia/contact"
import { SiteFooter } from "@/components/estuscia/site-footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <About />
        <Offers />
        <Plans />
        <Membership />
        <Process />
        <Security />
        <Calculator />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  )
}
