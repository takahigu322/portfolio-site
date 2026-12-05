import { GraduationCap } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { learning } from "@/lib/portfolio-data"

export function LearningSection() {
  return (
    <section id="learning" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          icon={GraduationCap}
          eyebrow="Learning"
          title="What I'm exploring now"
          description="現在注力して学習・検証している技術領域です。"
        />

        <ul className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {learning.map((item) => (
            <li
              key={item.title}
              className="group rounded-xl border border-border/60 bg-[#141414] p-6 transition-all duration-300 hover:scale-105 hover:border-accent/40 hover:bg-[#1a1a1a]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-mono font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
