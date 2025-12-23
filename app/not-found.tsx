"use client"

import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import Link from "next/link"

export default function NotFound() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 flex items-center justify-center">
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <h1 className="text-6xl md:text-7xl font-normal text-muted-foreground/20">404</h1>
              <p className="text-sm text-muted-foreground">this page doesn't exist</p>
            </div>
            <Link
              href="/"
              className="inline-block text-sm text-muted-foreground hover:text-[var(--accent-color)] transition-colors"
            >
              ← back home
            </Link>
          </div>
        </main>
      </div>
    </ThemeProvider>
  )
}
