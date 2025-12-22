import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Work & Experience — Gayathra Bhatt",
  description: "Professional experience in SOC operations, SIEM monitoring, and cybersecurity",
}

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
