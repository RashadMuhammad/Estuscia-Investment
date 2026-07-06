import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#home" className={cn("flex items-center gap-2.5", className)} aria-label="Estuscia Capital home">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-brand-foreground">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M4 18 L10 11 L14 14 L20 6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 6 H20 V11" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-serif text-xl font-semibold tracking-[0.15em] text-foreground">
        ESTUSCIA
      </span>
    </a>
  )
}
