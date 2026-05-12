import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "NoorNikkah - Islamic Matrimony | Find Your Life Partner with Trust & Privacy",
  description:
    "A trust-based Islamic matrimony platform. Find your life partner with privacy, modesty, and purpose. Verified profiles for serious Muslims.",
  keywords: ["Islamic matrimony", "Muslim marriage", "halal dating", "Muslim matchmaking", "NoorNikkah"],
  openGraph: {
    title: "NoorNikkah - Islamic Matrimony",
    description: "Find your life partner with trust, privacy, and purpose.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-neutral-900">
        {children}
      </body>
    </html>
  )
}
