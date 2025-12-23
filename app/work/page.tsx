"use client"

import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import Link from "next/link"

export default function WorkPage() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Navigation />
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-20 md:px-8 md:py-24 lg:py-28">
          <div className="mb-12 md:mb-16">
            <h1 className="text-2xl md:text-3xl font-normal mb-3 lg:text-4xl">work & things</h1>
            <p className="text-xs md:text-sm text-muted-foreground">stuff i've done and currently doing</p>
          </div>

          <div className="space-y-10 md:space-y-12">
            {/* Quantum Sandwich Physicist */}
            <div className="group space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">
                  <span className="text-muted-foreground/60 font-mono group-hover:text-[var(--accent-color)] transition-colors">1.</span>{" "}
                  quantum sandwich physicist
                </h2>
                <span className="text-xs text-muted-foreground">jan 2024 - present</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">interdimensional deli corp -- parallel universe research</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>researched parallel universe sandwich configurations and discovered toast exists in 17 dimensions</li>
                <li>accidentally created a black hole made of peanut butter that consumed three parallel timelines</li>
                <li>developed revolutionary algorithms for optimal banana peeling across multiple realities</li>
                <li>implemented machine learning models that predict sandwich collapse with 87% accuracy</li>
              </ul>
            </div>

            {/* Professional Cloud Shaper */}
            <div className="group space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">
                  <span className="text-muted-foreground/60 font-mono group-hover:text-[var(--accent-color)] transition-colors">2.</span>{" "}
                  professional cloud shaper
                </h2>
                <span className="text-xs text-muted-foreground">jun 2023 - dec 2023</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">atmospheric sculpture studios -- weather manipulation</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>sculpted clouds into corporate logos using mind control and weather manipulation techniques</li>
                <li>successfully formed a 3-mile-wide mcdonald's golden arches over chicago</li>
                <li>was sued by meteorologists for weather crimes and defended myself with weather-based evidence</li>
                <li>created the world's first cloud-based cloud storage system using actual clouds</li>
              </ul>
            </div>

            {/* Time-Traveling Barista */}
            <div className="group space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">
                  <span className="text-muted-foreground/60 font-mono group-hover:text-[var(--accent-color)] transition-colors">3.</span>{" "}
                  time-traveling barista
                </h2>
                <span className="text-xs text-muted-foreground">jan 2023 - may 2023</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">temporal coffee emporium -- chronocafe operations</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>served coffee to dinosaurs and future robots simultaneously across different time periods</li>
                <li>invented espresso that makes you experience yesterday's coffee tomorrow</li>
                <li>accidentally caused the extinction of the dodo bird by serving them decaf coffee</li>
                <li>developed temporal brewing techniques that extract coffee flavor from parallel timeline beans</li>
              </ul>
            </div>

            {/* Emotional Support Potato */}
            <div className="group space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">
                  <span className="text-muted-foreground/60 font-mono group-hover:text-[var(--accent-color)] transition-colors">4.</span>{" "}
                  emotional support potato
                </h2>
                <span className="text-xs text-muted-foreground">sep 2022 - dec 2022</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">vegetable therapy associates -- tuber counseling</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>provided psychological counseling as a sentient potato to overcome human anxiety</li>
                <li>helped 234 clients overcome anxiety through potato-based wisdom and starchy insights</li>
                <li>wrote bestselling book 'tuber therapy: finding your inner starch'</li>
                <li>developed groundbreaking potato meditation techniques for stress relief</li>
              </ul>
            </div>

            {/* Intergalactic Pizza Delivery */}
            <div className="group space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">
                  <span className="text-muted-foreground/60 font-mono group-hover:text-[var(--accent-color)] transition-colors">5.</span>{" "}
                  intergalactic pizza delivery driver
                </h2>
                <span className="text-xs text-muted-foreground">mar 2022 - aug 2022</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">cosmic crust deliveries -- space food logistics</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>delivered pepperoni pizza to alien civilizations across 7 galaxies simultaneously</li>
                <li>discovered that martians prefer pineapple on pizza (controversial finding)</li>
                <li>once fought a space worm with a pizza cutter to successfully deliver a supreme pizza</li>
                <li>optimized delivery routes through wormholes for faster pizza service across dimensions</li>
              </ul>
            </div>

            {/* Skills section */}
            <div className="space-y-4 pt-8 border-t border-border">
              <h3 className="text-base font-normal">technical skills</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13px] text-muted-foreground">
                <div>
                  <p className="text-xs text-foreground mb-2">sandwich engineering</p>
                  <p>quantum toast theory, parallel universe bread, interdimensional layering</p>
                </div>
                <div>
                  <p className="text-xs text-foreground mb-2">cloud manipulation</p>
                  <p>weather control, atmospheric sculpture, mind-based cloud shaping</p>
                </div>
                <div>
                  <p className="text-xs text-foreground mb-2">temporal brewing</p>
                  <p>time-travel coffee, yesterday's espresso tomorrow, dinosaur-friendly beverages</p>
                </div>
                <div>
                  <p className="text-xs text-foreground mb-2">vegetable psychology</p>
                  <p>potato counseling, tuber therapy, starchy wisdom, root vegetable empathy</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-foreground mb-2">intergalactic logistics</p>
                  <p>space pizza delivery, wormhole routing, alien food preferences, cosmic crust management</p>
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
