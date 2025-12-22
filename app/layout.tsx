import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})
const _geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Gayathra Bhatt — SOC Analyst & Cybersecurity Professional",
  description:
    "SOC-focused cybersecurity professional skilled in SIEM monitoring, threat detection, and incident response",
  openGraph: {
    title: "Gayathra Bhatt — SOC Analyst",
    description: "SOC-focused cybersecurity professional in Delhi",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Gayathra Bhatt — SOC Analyst",
    description: "SOC-focused cybersecurity professional in Delhi",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>){
  return (
    <html lang="en" className={`${_geist.variable} ${_geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
