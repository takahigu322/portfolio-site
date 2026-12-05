import { highlights } from "@/lib/portfolio-data"

export function StatsSection() {
  return (
    <section aria-label="Highlights" className="border-y border-border/40 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.value} className="flex flex-col items-center gap-1 text-center">
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-mono text-4xl font-bold tracking-tight sm:text-5xl">{item.value}</dd>
              <dd className="text-sm text-foreground/90">{item.label}</dd>
              <dd className="font-mono text-xs text-muted-foreground">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
