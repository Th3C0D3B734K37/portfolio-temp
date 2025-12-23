import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _metadataBase = (() => {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.SITE_URL
  if (envUrl) return new URL(envUrl)
  return new URL("http://localhost:3000")
})()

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
  metadataBase: _metadataBase,
  title: "John Doe — Software Developer & Engineer",
  description:
    "Full-stack developer skilled in modern web technologies and software engineering",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "John Doe — Software Developer",
    description: "Full-stack developer in San Francisco",
    type: "website",
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "John Doe — Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "John Doe — Software Developer",
    description: "Full-stack developer in San Francisco",
    images: ["/twitter-image"],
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
