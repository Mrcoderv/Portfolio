import type React from "react"
import type { Metadata, Viewport } from "next"
import { Anton } from "next/font/google"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ReactLenis } from "lenis/react"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import "lenis/dist/lenis.css"
import "./globals.css"

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0E1A2B" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1A2B" },
  ],
}

export const metadata: Metadata = {
  title: "Raghav Vian Panthi | Full Stack Developer Nepal",
  description:
    "Full Stack Developer from Nepal working in backend engineering with Go and Python, full-stack development, and AI/ML.",

  generator: "Next.js",
  applicationName: "Raghav Panthi Portfolio",
  referrer: "origin-when-cross-origin",

  keywords: [
    "Raghav Panthi",
    "Raghav Vian Panthi",
    "Full Stack Developer Nepal",
    "Backend Engineering",
    "Go Developer Nepal",
    "AI Developer Nepal",
    "Full Stack Developer",
    "Data Analytics Developer",
    "Python Developer Nepal",
    "Java Developer Nepal",
    "Backend Developer Nepal",
    "AI Projects Nepal",
    "Machine Learning Projects",
    "Data Science Portfolio",
    "Fintech Developer",
    "NEPSE Analysis App",
    "Stock Market Analysis Nepal",
    "AI Fintech Platform",
    "FastAPI Developer",
    "Flask Developer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js Developer",
    "Software Developer Nepal",
    "Developer Portfolio",
    "Tech Portfolio Nepal",
    "Omdena Contributor",
    "AI Portfolio",
    "Data Driven Applications",
    "Modern Web Development",
    "Tech Blog Nepal"
  ],

  authors: [{ name: "Raghav Vian Panthi", url: "https://raghavpanthi.com.np" }],
  creator: "Raghav Vian Panthi",
  publisher: "Raghav Vian Panthi",

  metadataBase: new URL("https://raghavpanthi.com.np"),
  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Raghav Vian Panthi | Full Stack Developer",
    description:
      "Full Stack Developer from Nepal working in backend engineering with Go and Python, full-stack development, and AI/ML.",
    type: "website",
    url: "https://raghavpanthi.com.np",
    siteName: "Raghav Panthi Portfolio",
    images: [
      {
        url: "/media/og-thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Raghav Vian Panthi - Full Stack Developer from Nepal",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Raghav Vian Panthi | Full Stack Developer",
    description:
      "Full Stack Developer from Nepal working in backend engineering with Go and Python, full-stack development, and AI/ML.",
    images: ["/media/og-thumbnail.png"],
  },

  icons: {
    icon: "/favicon.svg",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "4sBh68lVaOhmJTCFQLV83db-LlGSskjPSRTs62X1sb0",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${anton.variable}`}>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}
      >
        <ReactLenis root options={{ autoRaf: true, lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true }}>
          <ThemeProvider attribute="class" forcedTheme="dark">
            <Suspense fallback={null}>{children}</Suspense>
            <Analytics />
          </ThemeProvider>
        </ReactLenis>
      </body>
    </html>
  )
}
