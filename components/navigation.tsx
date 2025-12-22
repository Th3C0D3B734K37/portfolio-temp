"use client"

import { useTheme } from "@/components/theme-provider"
import { Moon, Sun } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const { theme, toggleTheme } = useTheme()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-md border-b border-border/50">
      <div className="mx-auto max-w-3xl px-5 py-3 md:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-normal group">
            <span>gayathra.</span>
            <span className="group-hover:text-[var(--accent-green)]">bhatt</span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-[var(--accent-green)] transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
