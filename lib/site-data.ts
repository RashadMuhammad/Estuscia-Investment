export const company = {
  name: "Estuscia Capital",
  group: "Estuscia Group Pvt Ltd",
  tagline: "Smart Investments, Stronger Futures.",
  phone: "+91 7907 046 955",
  phoneHref: "tel:+917907046955",
  email: "estusciagroup@gmail.com",
  address: "HiLITE Business Park, Calicut",
}

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Offers", href: "#offers" },
  { label: "Plans", href: "#plans" },
  { label: "Membership", href: "#membership" },
  { label: "Process", href: "#process" },
  { label: "Calculator", href: "#calculator" },
  { label: "FAQ", href: "#faq" },
]

export type Offer = {
  id: string
  badge: string
  title: string
  highlight: string
  returns: string
  featured?: boolean
  stats: { label: string; value: string }[]
  perks: string[]
}

export const offers: Offer[] = [
  {
    id: "inauguration",
    badge: "Inauguration Offer",
    title: "Secure Your Future with Smart Investment",
    highlight: "Limited slots · June 20 – July 10",
    returns: "30 Days · 50% Returns",
    featured: true,
    stats: [
      { label: "Minimum Investment", value: "₹10,000" },
      { label: "Investment Period", value: "30 Days" },
      { label: "Profit Share", value: "50%" },
    ],
    perks: ["Transparent process", "Trusted wealth partner", "Committed to growth"],
  },
  {
    id: "confidence",
    badge: "Short Term",
    title: "Invest with Purpose, Grow with Confidence",
    highlight: "Quick 40-day cycle",
    returns: "40 Days · 10% Returns",
    stats: [
      { label: "Principal Investment", value: "₹1,00,000" },
      { label: "Investment Period", value: "40 Days" },
      { label: "Profit Share", value: "10%" },
    ],
    perks: ["Fast returns", "Low commitment", "Easy exit"],
  },
  {
    id: "secure-tomorrow",
    badge: "Popular Plan",
    title: "Smart Invest for a Secure Tomorrow",
    highlight: "Steady monthly payouts",
    returns: "5 Months · 50% Returns",
    stats: [
      { label: "Principal Investment", value: "₹1,00,000" },
      { label: "Investment Period", value: "5 Months" },
      { label: "Profit Share", value: "50%" },
      { label: "Monthly Share", value: "10%" },
    ],
    perks: ["Easy exit", "Free financial awareness", "Exclusive membership"],
  },
  {
    id: "stronger-futures",
    badge: "Premium Plan",
    title: "Smart Investments, Stronger Futures",
    highlight: "Standard investor card included",
    returns: "8 Months · 82% Returns",
    stats: [
      { label: "Principal Investment", value: "₹1,00,000" },
      { label: "Investment Period", value: "8 Months" },
      { label: "Profit Share", value: "82%" },
      { label: "Monthly Share", value: "10.25%" },
    ],
    perks: ["Highest returns", "Standard investor card", "Priority support"],
  },
]

export type Plan = {
  name: string
  minimum: string
  duration: string
  monthlyReturn: string
  totalReturn: string
  benefits: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Starter",
    minimum: "₹10,000",
    duration: "30 Days",
    monthlyReturn: "50%",
    totalReturn: "50%",
    benefits: ["Inauguration pricing", "Easy exit", "Free financial guidance"],
  },
  {
    name: "Growth",
    minimum: "₹1,00,000",
    duration: "5 Months",
    monthlyReturn: "10%",
    totalReturn: "50%",
    benefits: ["Monthly payouts", "Exclusive membership", "Free financial awareness"],
    featured: true,
  },
  {
    name: "Premium",
    minimum: "₹1,00,000",
    duration: "8 Months",
    monthlyReturn: "10.25%",
    totalReturn: "82%",
    benefits: ["Standard investor card", "Priority support", "Dedicated advisor"],
  },
]

export type Membership = {
  name: string
  tier: string
  description: string
  perks: string[]
}

export const memberships: Membership[] = [
  {
    name: "FutureGrow",
    tier: "Entry",
    description: "Begin your wealth journey with guided investing.",
    perks: ["Digital membership card", "Standard support", "Financial education access"],
  },
  {
    name: "WealthRise",
    tier: "Silver",
    description: "Higher limits and better perks for growing portfolios.",
    perks: ["Priority support", "Higher investment limits", "Quarterly reviews"],
  },
  {
    name: "CapitalEdge",
    tier: "Gold",
    description: "Premium services for serious investors.",
    perks: ["Dedicated advisor", "Exclusive benefits", "Early plan access"],
  },
  {
    name: "Aureus",
    tier: "Platinum",
    description: "Elite management with concierge-level attention.",
    perks: ["Personal portfolio manager", "Premium services", "Custom strategies"],
  },
  {
    name: "Dynasty One",
    tier: "Elite",
    description: "For families building generational wealth.",
    perks: ["Family accounts", "Legacy planning", "VIP events"],
  },
  {
    name: "Legacy Black",
    tier: "Invite Only",
    description: "Our most exclusive membership with unlimited access.",
    perks: ["Unlimited limits", "24/7 concierge", "Private opportunities"],
  },
]

export const processSteps = [
  { step: "01", title: "Register", desc: "Create your Estuscia account in minutes." },
  { step: "02", title: "Complete KYC", desc: "Verify your identity securely and quickly." },
  { step: "03", title: "Sign Agreement", desc: "Review and sign a transparent investment agreement." },
  { step: "04", title: "Transfer Investment", desc: "Fund your plan through secure channels." },
  { step: "05", title: "Portfolio Activation", desc: "Your investment is activated and tracked." },
  { step: "06", title: "Monthly Returns", desc: "Receive consistent, scheduled payouts." },
]

export const securityItems = [
  { title: "Company Registration", desc: "Registered entity under Estuscia Group Pvt Ltd." },
  { title: "MSME Registered", desc: "Recognised under the MSME framework." },
  { title: "ISO Certification", desc: "Quality-driven operational standards." },
  { title: "Investment Agreement", desc: "Every investment is legally documented." },
  { title: "MOA / AOA / PAN / GST", desc: "Full statutory documentation available." },
  { title: "Compliance & Risk", desc: "Dedicated legal, compliance and risk teams." },
]

export const faqs = [
  {
    q: "How are the returns generated?",
    a: "Returns are generated through professionally managed investment strategies across the Estuscia ecosystem, including finance, technology and commercial ventures. Every plan is backed by a transparent investment agreement.",
  },
  {
    q: "What is the minimum investment?",
    a: "You can start from as little as ₹10,000 during our inauguration offer. Standard plans typically begin at ₹1,00,000.",
  },
  {
    q: "How do withdrawals work?",
    a: "Monthly returns are paid on schedule to your registered account. Several plans also offer an easy-exit option at the end of the term.",
  },
  {
    q: "Is KYC required?",
    a: "Yes. To keep the platform secure and compliant, all investors complete a quick KYC verification before their portfolio is activated.",
  },
  {
    q: "Is my investment legally protected?",
    a: "Every investment is covered by a signed agreement. Estuscia maintains company registration, MSME and ISO documentation, and dedicated legal and compliance teams.",
  },
  {
    q: "How will I be taxed on returns?",
    a: "Returns may be subject to applicable taxes based on your profile. Our financial awareness program helps you plan accordingly, and detailed reports are available for your records.",
  },
]
