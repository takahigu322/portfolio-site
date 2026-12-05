import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  icon: LucideIcon
  eyebrow: string
  title: string
  description?: string
  align?: "center" | "left"
}

export function SectionHeading({ icon: Icon, eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <div className={cn("flex items-center gap-2 text-sm text-accent", align === "center" && "justify-center")}>
        <Icon className="h-4 w-4" aria-hidden="true" />
        <span className="font-mono uppercase tracking-wider">{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>}
    </div>
  )
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-border/60 bg-secondary/50 px-2 py-0.5 font-mono text-xs text-muted-foreground">
      {children}
    </span>
  )
}

export function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}
