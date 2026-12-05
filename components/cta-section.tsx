import { Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { XLogo } from "@/components/section-heading"
import { profile } from "@/lib/portfolio-data"

export function CTASection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-hidden border-t border-border/40 bg-card/30 py-24 sm:py-32"
    >
      <div className="absolute inset-0 flex items-end justify-center overflow-hidden" aria-hidden="true">
        <div
          className="w-[200%] h-[70%] origin-bottom animate-floor"
          style={{
            background: `
              linear-gradient(to right, #3a3a3a 2px, transparent 2px),
              linear-gradient(to bottom, #3a3a3a 2px, transparent 2px)
            `,
            backgroundSize: "4rem 4rem",
            transform: "perspective(500px) rotateX(60deg)",
            maskImage: "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 50%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-wider text-accent">Contact</p>
          <h2 className="mt-4 font-mono text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {"Let's build something together."}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            研究・共同開発・登壇などのご相談は、GitHub または X からお気軽にご連絡ください。
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              <a href={profile.x} target="_blank" rel="noopener noreferrer">
                <XLogo className="h-4 w-4" />
                Follow on X
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
