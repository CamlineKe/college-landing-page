import type React from "react"
import type { Metadata } from "next"
import "./globals.css"


// Removed invalid Geist font imports. Use CDN in globals.css

export const metadata: Metadata = {
  title: "Excellence University - Shaping Tomorrow's Leaders",
  description:
    "Join Excellence University and unlock your potential. Discover world-class programs, innovative research opportunities, and a vibrant campus community.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
  <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  )
}
