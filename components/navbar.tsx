"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Github, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navItems, profile } from "@/lib/portfolio-data"
import { scrollToSection } from "@/lib/site-config"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (scrollToSection(href)) e.preventDefault()
    setIsOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-mono text-lg font-semibold tracking-tight">
            {profile.logoMain}
            <span className="text-accent">.</span>
            {profile.logoSuffix}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden md:flex">
          <Button asChild size="sm" variant="outline" className="bg-transparent">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </Button>
        </div>
        <button
          type="button"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {isOpen && (
        <div id="mobile-menu" className="border-t border-border/40 bg-background md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-4 px-4 py-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="text-sm text-muted-foreground"
              >
                {item.label}
              </a>
            ))}
            <Button asChild size="sm" variant="outline" className="mt-2 bg-transparent">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
