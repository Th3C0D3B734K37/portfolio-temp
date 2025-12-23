import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Work & Experience — John Doe",
  description: "Professional experience in software development, web engineering, and full-stack development",
}

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
