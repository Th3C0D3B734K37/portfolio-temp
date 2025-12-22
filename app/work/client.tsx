"use client"

import { Navigation } from "@/components/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { Contact } from "@/components/contact"
import Link from "next/link"

export default function WorkClientPage() {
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
            {/* Tata STRIVE */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">1. tata strive</h2>
                <span className="text-xs text-muted-foreground">aug 2025 - present</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">cybersecurity trainee -- soc operations</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>trained in soc workflows including alert triage, incident response, and threat hunting</li>
                <li>built and analyzed siem dashboards using splunk and wazuh</li>
                <li>performed endpoint log analysis using sysmon to identify suspicious activity</li>
                <li>practiced windows and linux system hardening and security monitoring techniques</li>
              </ul>
            </div>

            {/* DEF CON Group */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">2. def con group (local chapter)</h2>
                <span className="text-xs text-muted-foreground">feb 2025 - aug 2025</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">team manager</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>coordinated team activities and supported cybersecurity community initiatives</li>
                <li>facilitated internal communication and organized technical learning sessions</li>
                <li>contributed to collaborative projects and peer learning efforts</li>
              </ul>
            </div>

            {/* Cyber Secured India */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">3. cyber secured india</h2>
                <span className="text-xs text-muted-foreground">sep 2024 - jan 2025</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">security intern</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>analyzed windows and linux security logs to detect authentication anomalies and suspicious processes</li>
                <li>correlated siem alerts and mapped observed activity to mitre att&ck techniques</li>
                <li>assisted in vulnerability assessments and collaborated with it teams on remediation efforts</li>
              </ul>
            </div>

            {/* Immersive Labs */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">4. immersive labs</h2>
                <span className="text-xs text-muted-foreground">sep 2024 - aug 2025</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">cybersecurity practitioner</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>completed 135+ hands-on labs simulating soc incidents and real-world attack scenarios</li>
                <li>developed python and bash scripts for log parsing, alert enrichment, and automation</li>
                <li>evaluated defensive controls across endpoint, server, and network environments</li>
              </ul>
            </div>

            {/* Motiv-Us Innovation */}
            <div className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h2 className="text-lg font-normal">5. motiv-us innovation</h2>
                <span className="text-xs text-muted-foreground">jun 2024 - sep 2024</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">embedded developer intern</p>
              <ul className="text-[13px] leading-relaxed text-muted-foreground max-w-2xl list-disc pl-4 space-y-1">
                <li>worked on microcontroller-based firmware development and hardware integration</li>
                <li>gained exposure to low-level system behavior relevant to device and iot security</li>
              </ul>
            </div>

            {/* Skills section */}
            <div className="space-y-4 pt-8 border-t border-border">
              <h3 className="text-base font-normal">technical skills</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13px] text-muted-foreground">
                <div>
                  <p className="text-xs text-foreground mb-2">siem & monitoring</p>
                  <p>splunk, wazuh, osquery, log correlation, alert triage</p>
                </div>
                <div>
                  <p className="text-xs text-foreground mb-2">endpoint security</p>
                  <p>sysmon, windows event logs, linux audit logs, edr concepts</p>
                </div>
                <div>
                  <p className="text-xs text-foreground mb-2">network security</p>
                  <p>wireshark, tcpdump, nmap, snort, netcat, network forensics</p>
                </div>
                <div>
                  <p className="text-xs text-foreground mb-2">scripting & automation</p>
                  <p>python (security automation), bash, powershell</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-foreground mb-2">platforms & frameworks</p>
                  <p>mitre att&ck, nist csf, windows server, linux (ubuntu, kali)</p>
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
