"use client"

import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

export default function InterestsPage() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-28">
          <div className="mb-12 md:mb-16">
            <h1 className="text-2xl md:text-3xl font-normal mb-3 lg:text-4xl">interests & hobbies</h1>
            <p className="text-xs md:text-sm text-muted-foreground">things i do when not coding</p>
          </div>

          <div className="space-y-8 md:space-y-10">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-lg font-normal">web development</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  exploring new frameworks and technologies. building side projects and experimenting with different
                  architectures. it's like playing with legos, except the pieces are code and the possibilities are endless.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-normal">open source</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  contributing to open source projects when i can. mostly focus on documentation and bug fixes
                  since that helps everyone. it's fun giving back to the community that taught me so much.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-normal">gaming and fitness</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  staying active and balanced. enjoy strategy games that challenge the mind and physical activities
                  that keep the body healthy. both require discipline and continuous improvement.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-normal">reading & learning</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  constantly learning new things through books, articles, and online courses. believe in lifelong
                  learning and staying curious. there's always something new to discover in tech and beyond.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-[var(--accent-color)] transition-colors inline-flex items-center gap-2"
            >
              ← back home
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
