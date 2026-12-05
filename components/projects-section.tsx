import { FolderGit2 } from "lucide-react"
import { SectionHeading, Tag } from "@/components/section-heading"
import { projects } from "@/lib/portfolio-data"

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          icon={FolderGit2}
          eyebrow="Projects"
          title="Selected research & engineering work"
          description="研究成果と、それを現場・デモへ落とし込んだプロジェクトです。"
        />

        <ul className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li
              key={project.title}
              className="group flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/50 p-8 transition-all duration-300 hover:border-accent/60 hover:bg-card hover:shadow-[0_0_48px_-16px_var(--accent)]"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary transition-colors group-hover:bg-accent/10">
                  <project.icon
                    className="h-6 w-6 text-foreground transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <span className="rounded-full border border-border/60 px-3 py-1 font-mono text-xs text-muted-foreground">
                  {project.status}
                </span>
              </div>
              <h3 className="font-mono text-lg font-semibold leading-snug text-balance">{project.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
