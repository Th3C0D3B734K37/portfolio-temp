"use client"

import { Hero } from "@/components/hero"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import Link from "next/link"

export default function Page() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 md:px-8 md:py-16">
          <Hero />

          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <a
              href="/resume.pdf"
              className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
            >
              resume ↗
            </a>
            <Link
              href="/work"
              className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
            >
              work ↗
            </Link>
            <Link
              href="/projects"
              className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
            >
              projects ↗
            </Link>
            <Link
              href="/certifications"
              className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
            >
              certs ↗
            </Link>
            <Link
              href="/blog"
              className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
            >
              blog ↗
            </Link>
            <Link
              href="/interests"
              className="text-foreground hover:text-[var(--accent-color)] transition-colors underline decoration-1 underline-offset-4 whitespace-nowrap"
            >
              interests ↗
            </Link>
          </div>
        </main>
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}
