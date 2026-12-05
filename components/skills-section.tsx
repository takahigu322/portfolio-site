"use client"

import { useState, useEffect } from "react"
import { Layers } from "lucide-react"
import { SectionHeading, Tag } from "@/components/section-heading"
import { skillTabs, type SkillTabKey } from "@/lib/portfolio-data"

function lineClass(line: string) {
  const trimmed = line.trimStart()
  if (trimmed.startsWith("#") || trimmed.startsWith("//")) return "text-muted-foreground/60 italic"
  if (/^(import|from|def|return|export|const)\b/.test(trimmed)) return "text-accent"
  if (/^-?\s*[a-z_]+:/.test(trimmed)) return "text-foreground"
  return "text-foreground/80"
}

export function SkillsSection() {
  const [activeKey, setActiveKey] = useState<SkillTabKey>(skillTabs[0].key)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  const activeTab = skillTabs.find((tab) => tab.key === activeKey) ?? skillTabs[0]

  useEffect(() => {
    const fullText = activeTab.code

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedText(fullText)
      setIsTyping(false)
      return
    }

    setDisplayedText("")
    setIsTyping(true)

    let currentIndex = 0
    const typeInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        currentIndex = Math.min(currentIndex + 2, fullText.length)
        setDisplayedText(fullText.slice(0, currentIndex))
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)
      }
    }, 8)

    return () => clearInterval(typeInterval)
  }, [activeTab])

  return (
    <section id="skills" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          icon={Layers}
          eyebrow="Skills"
          title="From pixels to robots to production"
          description="画像認識・異常検知のモデル開発から、ロボット・光学系との統合、実験管理やWeb開発までをカバーしています。"
        />

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="flex flex-col gap-8 md:flex-row">
            <div role="tablist" aria-label="Skill categories" className="flex flex-col gap-3 md:w-56">
              {skillTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  id={`tab-${tab.key}`}
                  aria-selected={activeKey === tab.key}
                  aria-controls="skills-panel"
                  onClick={() => setActiveKey(tab.key)}
                  className={`rounded-xl border px-4 py-3 text-left font-mono text-sm transition-all duration-200 ${
                    activeKey === tab.key
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border/60 bg-card/50 text-muted-foreground hover:border-accent/50 hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              id="skills-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeKey}`}
              className="flex min-w-0 flex-1 flex-col gap-4"
            >
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-[#141414]">
                <div className="flex h-10 items-center gap-2 border-b border-border/60 bg-[#1a1a1a] px-4">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" aria-hidden="true" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" aria-hidden="true" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" aria-hidden="true" />
                  <span className="ml-2 font-mono text-xs text-muted-foreground">{activeTab.file}</span>
                </div>
                <pre className="h-[340px] overflow-auto bg-[#0d0d0d] p-6">
                  <span className="sr-only">{activeTab.code}</span>
                  <code className="font-mono text-sm" aria-hidden="true">
                    {displayedText.split("\n").map((line, i) => (
                      <span key={i} className={`block ${lineClass(line)}`}>
                        {line || " "}
                      </span>
                    ))}
                    {isTyping && <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-accent align-middle" />}
                  </code>
                </pre>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label={`${activeTab.label} skills`}>
                {activeTab.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
