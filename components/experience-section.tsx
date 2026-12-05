import { Briefcase } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/lib/portfolio-data"

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-16 border-y border-border/40 bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          icon={Briefcase}
          eyebrow="Experience"
          title="Career & academic timeline"
          description="研究・実務・コミュニティ活動の歩みです。"
        />

        <ol className="mx-auto mt-16 flex max-w-4xl flex-col">
          {experience.map((item, index) => {
            const isLast = index === experience.length - 1
            return (
              <li key={item.title} className="flex gap-4 md:gap-8">
                <div className="hidden w-44 shrink-0 flex-col items-end gap-1 pt-5 text-right md:flex">
                  <span className="font-mono text-sm text-accent">{item.period}</span>
                  {item.periodNote && (
                    <span className="font-mono text-xs text-muted-foreground">{item.periodNote}</span>
                  )}
                </div>

                <div className="relative flex w-3 shrink-0 justify-center" aria-hidden="true">
                  <span className={`absolute top-0 w-px bg-border ${isLast ? "h-7" : "bottom-0"}`} />
                  <span className="relative mt-6 h-3 w-3 rounded-full bg-accent ring-4 ring-background" />
                </div>

                <div className={`flex-1 ${isLast ? "" : "pb-8"}`}>
                  <div className="mb-2 flex flex-wrap items-baseline gap-x-2 md:hidden">
                    <span className="font-mono text-sm text-accent">{item.period}</span>
                    {item.periodNote && (
                      <span className="font-mono text-xs text-muted-foreground">{item.periodNote}</span>
                    )}
                  </div>
                  <article className="rounded-xl border border-border/60 bg-[#141414] p-5 transition-colors hover:border-accent/40">
                    <h3 className="font-mono font-semibold leading-snug">{item.title}</h3>
                    {item.role && <p className="mt-1 font-mono text-sm text-accent">{item.role}</p>}
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </article>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
