"use client"

import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

function InterestsPageClient() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-28">
          <div className="mb-12 md:mb-16">
            <h1 className="text-2xl md:text-3xl font-normal mb-3 lg:text-4xl">interests & hobbies</h1>
            <p className="text-xs md:text-sm text-muted-foreground">things i do when not debugging alerts</p>
          </div>

          <div className="space-y-8 md:space-y-10">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-lg font-normal">threat hunting</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  proactively looking for bad stuff hiding in networks. it's like playing hide and seek with hackers,
                  except they don't know they're playing. spend a lot of time reading threat reports and trying out new
                  detection techniques.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-normal">ctf competitions</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  participate in capture the flag events when i can. mostly focus on forensics and log analysis
                  challenges since that's what i work with daily. it's fun applying work skills to puzzle-solving.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-normal">security research</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  staying updated with latest vulnerabilities, attack techniques, and defense strategies. follow
                  security researchers on twitter, read writeups, occasionally tinker with tools in my home lab.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-normal">automating stuff</h2>
                <p className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl">
                  writing python scripts to automate repetitive soc tasks. if i have to do something more than three
                  times, it's getting scripted. saved me countless hours of manual log parsing.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-[var(--accent-green)] transition-colors inline-flex items-center gap-2"
              >
                ← back home
              </Link>
            </div>
          </div>
        </main>
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}

export default InterestsPageClient
