"use client"

import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import Link from "next/link"

export default function CertificationsPage() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-28">
          <div className="mb-12 md:mb-16">
            <h1 className="text-2xl md:text-3xl font-normal mb-3 lg:text-4xl">certifications</h1>
            <p className="text-xs md:text-sm text-muted-foreground">paper proof that i know things</p>
          </div>

          <div className="space-y-8 md:space-y-10">
            {/* Certifications Section */}
            <div className="space-y-6">
              <h2 className="text-lg font-normal border-b border-border pb-2 mb-4">certifications</h2>

              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">advanced interdimensional sandwich theory certification</h3>
                    <span className="text-xs text-muted-foreground">dec 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">multiverse culinary institute</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">professional cloud sculpting master's degree</h3>
                    <span className="text-xs text-muted-foreground">nov 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">atmospheric arts academy</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">temporal coffee brewing license</h3>
                    <span className="text-xs text-muted-foreground">feb 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">chronological barista federation</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">sentient vegetable counseling certification</h3>
                    <span className="text-xs text-muted-foreground">aug 2024</span>
                  </div>
                  <p className="text-xs text-muted-foreground">plant psychology association</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">intergalactic food handling permit</h3>
                    <span className="text-xs text-muted-foreground">aug 2024</span>
                  </div>
                  <p className="text-xs text-muted-foreground">cosmic health department</p>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-6 pt-4">
              <h2 className="text-lg font-normal border-b border-border pb-2 mb-4">education</h2>

              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">phd in quantum sandwich engineering</h3>
                    <span className="text-xs text-muted-foreground">2021 - 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">multiversity of parallel dimensions • gpa: 9.2 / 10.0</p>
                  <p className="text-[13px] text-muted-foreground">specialization in interdimensional toast physics</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">advanced cloud manipulation diploma</h3>
                    <span className="text-xs text-muted-foreground">2019 - 2020</span>
                  </div>
                  <p className="text-xs text-muted-foreground">atmospheric sculpture academy • 94.7%</p>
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
          </div>
        </main>
        <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}
