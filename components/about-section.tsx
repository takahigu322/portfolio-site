"use client"

import { useState, useEffect, useRef } from "react"
import { User } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { aboutCards, aboutTerminal } from "@/lib/portfolio-data"

const fullText = aboutTerminal.map((entry) => `$ ${entry.command}\n${entry.output}`).join("\n\n")

export function AboutSection() {
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasAnimated(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasAnimated) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedText(fullText)
      return
    }

    setDisplayedText("")
    setIsTyping(true)

    let currentIndex = 0
    const typeInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1))
        currentIndex++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)
      }
    }, 14)

    return () => clearInterval(typeInterval)
  }, [hasAnimated])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="scroll-mt-16 border-y border-border/40 bg-card/30 py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <SectionHeading
              icon={User}
              eyebrow="About Me"
              title="Research meets real-world vision systems"
              description="研究と実装の両輪で、産業用ビジョンAIを現場で動くかたちにすることを目指しています。"
              align="left"
            />
            <ul className="flex flex-col gap-4">
              {aboutCards.map((card) => (
                <li key={card.title} className="flex gap-4 rounded-xl border border-border/60 bg-[#141414] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold">{card.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-border/60 bg-[#141414]">
              <div className="flex h-8 shrink-0 items-center gap-2 border-b border-border/60 bg-[#1a1a1a] px-4">
                <div className="h-3 w-3 rounded-full bg-red-500/80" aria-hidden="true" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" aria-hidden="true" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">takahiro@fukuoka: ~</span>
              </div>
              <div className="flex-1 bg-[#0d0d0d] p-5 font-mono text-sm leading-relaxed">
                <p className="sr-only">{fullText}</p>
                <code className="whitespace-pre-wrap break-words text-muted-foreground" aria-hidden="true">
                  {displayedText.split("\n").map((line, i) => (
                    <span key={i} className={`block ${line.startsWith("$") ? "text-accent" : "text-foreground/85"}`}>
                      {line || "\u00A0"}
                    </span>
                  ))}
                  {isTyping && <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-accent align-middle" />}
                  {!isTyping && hasAnimated && (
                    <span className="block">
                      <span className="text-accent">$ </span>
                      <span className="inline-block h-4 w-2 animate-blink bg-accent align-middle" />
                    </span>
                  )}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
