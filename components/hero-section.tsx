"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Gauge, MapPin } from "lucide-react"
import { hero, heroConsole, profile } from "@/lib/portfolio-data"
import { scrollToSection } from "@/lib/site-config"

const MAP_COLS = 16
const MAP_ROWS = 10

// Deterministic synthetic heatmap (decorative UI, not real inspection data).
const anomalyMap = Array.from({ length: MAP_COLS * MAP_ROWS }, (_, i) => {
  const x = i % MAP_COLS
  const y = Math.floor(i / MAP_COLS)
  const primary = Math.exp(-(Math.hypot(x - 11, y - 3.5) ** 2) / 5)
  const secondary = 0.45 * Math.exp(-(Math.hypot(x - 4, y - 7) ** 2) / 2.5)
  // Fixed precision keeps server and client style strings identical (avoids hydration mismatch).
  return (0.06 + Math.max(primary, secondary) * 0.9).toFixed(3)
})

const CIRCUMFERENCE = 2 * Math.PI * 40

export function HeroSection() {
  const [displayedText1, setDisplayedText1] = useState("")
  const [displayedText2, setDisplayedText2] = useState("")
  const [isTypingDone, setIsTypingDone] = useState(false)
  const [isConsoleReady, setIsConsoleReady] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const text1 = hero.line1
  const text2 = hero.line2

  useEffect(() => {
    const readyTimer = setTimeout(() => setIsConsoleReady(true), 400)

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayedText1(text1)
      setDisplayedText2(text2)
      setIsTypingDone(true)
      return () => clearTimeout(readyTimer)
    }

    let currentIndex = 0
    const fullText = text1 + "|" + text2

    const typeInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        const parts = fullText.substring(0, currentIndex).split("|")
        setDisplayedText1(parts[0] || "")
        setDisplayedText2(parts[1] || "")
        currentIndex++
      } else {
        clearInterval(typeInterval)
        setIsTypingDone(true)
      }
    }, 70)

    return () => {
      clearInterval(typeInterval)
      clearTimeout(readyTimer)
    }
  }, [text1, text2])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    interface GridDot {
      x: number
      y: number
      direction: "horizontal" | "vertical"
      speed: number
      size: number
      opacity: number
      color: string
      targetX: number
      targetY: number
      trail: { x: number; y: number }[]
    }

    const colors = ["rgba(255, 255, 255, 0.5)"]
    const gridSize = 64
    const dotCount = 30

    const snapToGrid = (value: number) => Math.round(value / gridSize) * gridSize

    const gridDots: GridDot[] = []

    for (let i = 0; i < dotCount; i++) {
      const isHorizontal = Math.random() > 0.5
      const x = snapToGrid(Math.random() * canvas.offsetWidth)
      const y = snapToGrid(Math.random() * canvas.offsetHeight)

      gridDots.push({
        x,
        y,
        direction: isHorizontal ? "horizontal" : "vertical",
        speed: Math.random() * 9 + 7.5,
        size: Math.random() * 2 + 2,
        opacity: Math.random() * 0.5 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        targetX: x,
        targetY: y,
        trail: [],
      })
    }

    let animationId: number
    let lastTime = 0
    const frameInterval = 1000 / 30

    const animate = (currentTime: number) => {
      animationId = requestAnimationFrame(animate)

      const deltaTime = currentTime - lastTime
      if (deltaTime < frameInterval) return
      lastTime = currentTime - (deltaTime % frameInterval)

      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      gridDots.forEach((dot) => {
        dot.trail.unshift({ x: dot.x, y: dot.y })
        if (dot.trail.length > 10) dot.trail.pop()

        if (dot.direction === "horizontal") {
          if (Math.abs(dot.x - dot.targetX) < dot.speed) {
            dot.x = dot.targetX
            if (Math.random() > 0.7) {
              dot.direction = "vertical"
              const steps = Math.floor(Math.random() * 5) + 1
              dot.targetY = dot.y + (Math.random() > 0.5 ? 1 : -1) * steps * gridSize
            } else {
              const steps = Math.floor(Math.random() * 8) + 2
              dot.targetX = dot.x + (Math.random() > 0.5 ? 1 : -1) * steps * gridSize
            }
          } else {
            dot.x += dot.x < dot.targetX ? dot.speed : -dot.speed
          }
        } else {
          if (Math.abs(dot.y - dot.targetY) < dot.speed) {
            dot.y = dot.targetY
            if (Math.random() > 0.7) {
              dot.direction = "horizontal"
              const steps = Math.floor(Math.random() * 8) + 2
              dot.targetX = dot.x + (Math.random() > 0.5 ? 1 : -1) * steps * gridSize
            } else {
              const steps = Math.floor(Math.random() * 5) + 1
              dot.targetY = dot.y + (Math.random() > 0.5 ? 1 : -1) * steps * gridSize
            }
          } else {
            dot.y += dot.y < dot.targetY ? dot.speed : -dot.speed
          }
        }

        if (dot.x < -gridSize) {
          dot.x = canvas.offsetWidth + gridSize
          dot.targetX = dot.x
          dot.trail = []
        }
        if (dot.x > canvas.offsetWidth + gridSize) {
          dot.x = -gridSize
          dot.targetX = dot.x
          dot.trail = []
        }
        if (dot.y < -gridSize) {
          dot.y = canvas.offsetHeight + gridSize
          dot.targetY = dot.y
          dot.trail = []
        }
        if (dot.y > canvas.offsetHeight + gridSize) {
          dot.y = -gridSize
          dot.targetY = dot.y
          dot.trail = []
        }

        if (dot.trail.length > 1) {
          ctx.beginPath()
          ctx.moveTo(dot.x, dot.y)
          for (let i = 0; i < dot.trail.length; i++) {
            ctx.lineTo(dot.trail[i].x, dot.trail[i].y)
          }
          ctx.strokeStyle = dot.color
          ctx.globalAlpha = dot.opacity * 0.4
          ctx.lineWidth = dot.size
          ctx.lineCap = "round"
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = dot.color
        ctx.globalAlpha = dot.opacity * 0.15
        ctx.fill()

        ctx.beginPath()
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)
        ctx.fillStyle = dot.color
        ctx.globalAlpha = dot.opacity
        ctx.fill()
      })

      ctx.globalAlpha = 1
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationId)
    }
  }, [])

  const aurocDash = isConsoleReady ? (heroConsole.imageAuroc / 100) * CIRCUMFERENCE : 0

  return (
    <section className="relative overflow-hidden pt-20 pb-10 sm:pt-28 sm:pb-16 lg:pt-36">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none [mask-image:radial-gradient(ellipse_80%_60%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {hero.badge}
          </div>

          <h1 className="relative font-mono text-3xl font-bold tracking-tight sm:text-5xl lg:text-7xl">
            <span className="sr-only">
              {text1} {text2}
            </span>
            <span className="invisible" aria-hidden="true">
              <span className="text-balance">{text1}</span>
              <br />
              <span className="text-balance">{text2}</span>
            </span>

            <span className="absolute inset-0 flex flex-col items-center" aria-hidden="true">
              <span className="text-balance bg-gradient-to-r from-[#FFEFBA] to-[#FFFFFF] bg-clip-text text-transparent">
                {displayedText1}
                {displayedText2 === "" && (
                  <span className="inline-block w-[3px] h-[0.9em] bg-accent ml-1 animate-pulse" />
                )}
              </span>
              <span className="text-balance bg-gradient-to-r from-[#E44D26] to-[#F16529] bg-clip-text text-transparent">
                {displayedText2}
                {displayedText2 !== "" && (
                  <span
                    className={`inline-block w-[3px] h-[0.9em] bg-accent ml-1 ${
                      isTypingDone ? "animate-blink" : "animate-pulse"
                    }`}
                  />
                )}
              </span>
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a
                href="#projects"
                onClick={(e) => {
                  if (scrollToSection("#projects")) e.preventDefault()
                }}
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mt-20">
          <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 via-accent/10 to-accent/20 blur-3xl opacity-50" />

          <figure
            aria-label="AI anomaly detection research console"
            className="relative overflow-hidden rounded-xl border border-border/60 bg-[#141414] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border/60 bg-[#1a1a1a] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">vision-ai-console</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                  <span className="text-xs text-accent">Live</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-b border-border/60 bg-[#181818] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Model</span>
                <span className="font-mono text-sm text-foreground">{heroConsole.model}</span>
              </div>
              {heroConsole.showMetrics && (
                <div className="flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="text-xs text-muted-foreground">Inference Latency</span>
                  <span className="font-mono text-sm font-bold">{heroConsole.latencyMs} ms</span>
                </div>
              )}
            </div>

            <div className="grid divide-y divide-border/60 lg:grid-cols-[1fr_1.4fr_1.1fr] lg:divide-x lg:divide-y-0">
              <div className="flex flex-col items-center justify-center gap-4 p-6">
                <h3 className="self-start text-sm font-medium text-muted-foreground">Image AUROC</h3>
                {heroConsole.showMetrics ? (
                  <div className="relative h-40 w-40">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#262626" strokeWidth="10" />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={`${aurocDash} ${CIRCUMFERENCE}`}
                        className="transition-[stroke-dasharray] duration-[1500ms] ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-mono text-3xl font-bold">{heroConsole.imageAuroc}%</span>
                      <span className="text-xs text-muted-foreground">image-level</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Coming soon</p>
                )}
              </div>

              <div className="flex flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-muted-foreground">Anomaly Map</h3>
                  <span className="font-mono text-xs text-muted-foreground">patch 16×10</span>
                </div>
                <div className="relative overflow-hidden rounded-lg border border-border/40 bg-[#0d0d0d] p-2">
                  <div
                    className="grid gap-[3px]"
                    style={{ gridTemplateColumns: `repeat(${MAP_COLS}, minmax(0, 1fr))` }}
                    aria-hidden="true"
                  >
                    {anomalyMap.map((opacity, i) => (
                      <div key={i} className="aspect-square rounded-[2px] bg-accent" style={{ opacity }} />
                    ))}
                  </div>
                  <div
                    className="pointer-events-none absolute rounded-sm border border-foreground/70"
                    style={{ left: "56%", top: "8%", width: "28%", height: "66%" }}
                    aria-hidden="true"
                  >
                    <span className="absolute -top-5 left-0 font-mono text-[10px] text-foreground/80">anomaly</span>
                  </div>
                  <div
                    className="pointer-events-none absolute inset-y-0 w-px bg-foreground/60 shadow-[0_0_12px_2px_var(--accent)] animate-scan"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 p-6">
                <h3 className="text-sm font-medium text-muted-foreground">Recent Log</h3>
                <ul className="flex flex-col gap-2">
                  {heroConsole.logs.map((log, i) => (
                    <li
                      key={log.text}
                      className={`flex flex-col gap-1 rounded-lg border border-border/40 bg-[#1c1c1c] p-3 transition-all duration-500 ${
                        isConsoleReady ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                      }`}
                      style={{ transitionDelay: `${i * 150}ms` }}
                    >
                      <span className="font-mono text-xs font-bold text-accent">[{log.status}]</span>
                      <span className="font-mono text-sm text-foreground">{log.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {heroConsole.showMetrics && (
              <figcaption className="border-t border-border/60 bg-[#181818] px-4 py-2 text-xs text-muted-foreground">
                {heroConsole.metricsNote}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  )
}
