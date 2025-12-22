import type { Metadata } from "next"
import CertificationsClientPage from "./client-page"

export const metadata: Metadata = {
  title: "Certifications — Gayathra Bhatt",
  description: "Professional cybersecurity certifications including CEH, Splunk Power User, and Cisco",
}

export default function CertificationsPage() {
  return <CertificationsClientPage />
}
