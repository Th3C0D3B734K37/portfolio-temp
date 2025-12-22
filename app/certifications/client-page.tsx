"use client"

import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import Link from "next/link"

export default function CertificationsClientPage() {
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
                    <h3 className="text-base font-normal">certified network security practitioner (cnsp)</h3>
                    <span className="text-xs text-muted-foreground">dec 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">the secops group</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">osintcon certificate</h3>
                    <span className="text-xs text-muted-foreground">nov 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">osintcon</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">cybersecurity student certificate</h3>
                    <span className="text-xs text-muted-foreground">feb 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">stratosphere laboratory</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">immersive labs cpe certification (135+ labs)</h3>
                    <span className="text-xs text-muted-foreground">aug 2024</span>
                  </div>
                  <p className="text-xs text-muted-foreground">immersive labs</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">pre-security certification</h3>
                    <span className="text-xs text-muted-foreground">aug 2024</span>
                  </div>
                  <p className="text-xs text-muted-foreground">tryhackme</p>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-6 pt-4">
              <h2 className="text-lg font-normal border-b border-border pb-2 mb-4">education</h2>

              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">b.tech in computer science & engineering</h3>
                    <span className="text-xs text-muted-foreground">2021 - 2025</span>
                  </div>
                  <p className="text-xs text-muted-foreground">uttarakhand technical university • cgpa: 7.8 / 10.0</p>
                  <p className="text-[13px] text-muted-foreground">specialization in cybersecurity</p>
                </div>

                <div className="space-y-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-base font-normal">senior secondary (class xii - cbse)</h3>
                    <span className="text-xs text-muted-foreground">2019 - 2020</span>
                  </div>
                  <p className="text-xs text-muted-foreground">aryaman vikram birla institute of learning • 88.4%</p>
                </div>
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
