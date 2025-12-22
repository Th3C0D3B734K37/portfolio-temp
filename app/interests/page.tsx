import type { Metadata } from "next"
import InterestsPageClient from "./page.client"

export const metadata: Metadata = {
  title: "Interests — Gayathra Bhatt",
  description: "Personal interests in threat hunting, CTF competitions, security research, and automation",
}

export default function InterestsPage() {
  return <InterestsPageClient />
}
