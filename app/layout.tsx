import type React from "react"
import { Archivo, Space_Grotesk } from "next/font/google"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/react"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
}

export const metadata: Metadata = {
  metadataBase: new URL("https://rafaelabril.vercel.app"),
  alternates: { canonical: "/" },
  title: "Raphaël Saint-Aubert Abril — Sr. Product Manager & Digital Experience Designer",
  description:
    "Raphaël combines product strategy, digital transformation, and UI/UX excellence. Based in Paris, France — offering product management, digital strategy, website development, mobile apps, cloud solutions, and agile consulting to B2B and enterprise clients worldwide.",
  keywords: [
    "product manager",
    "product management",
    "digital transformation",
    "digital strategy",
    "ui/ux design",
    "ux design",
    "user experience",
    "frontend developer",
    "frontend engineering",
    "react developer",
    "next.js",
    "full stack developer",
    "agile coach",
    "scrum master",
    "website development",
    "web development",
    "mobile app development",
    "product design",
    "strategy consulting",
    "paris",
    "france",
    "eu",
    "europe",
    "b2b services",
    "saas",
    "enterprise software",
    "fintech",
    "fintech developer",
  ],
  authors: [{ name: "Raphaël Saint-Aubert Abril" }],
  creator: "Raphaël Saint-Aubert Abril",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rafaelabril.vercel.app",
    title: "Raphaël Saint-Aubert Abril — Sr. Product Manager & Digital Experience Designer",
    description:
      "Raphaël combines product strategy, digital transformation, and UI/UX excellence. Based in Paris, France.",
    siteName: "Rafael Abril Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Raphaël Saint-Aubert Abril — Sr. Product Manager Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raphaël Saint-Aubert Abril — Sr. Product Manager & Digital Experience Designer",
    description:
      "Raphaël combines product strategy, digital transformation, and UI/UX excellence. Based in Paris, France.",
    images: ["/og-image.jpg"],
    site: "https://rafaelabril.vercel.app",
    creator: "@Rafael_AbrilSA",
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
}

// ========== Structured Data (JSON-LD) ==========

/**
 * WebPage Schema — Represents this website
 */
const webPageSchema: { "@context": string; "@type": "WebPage"; "partOf": any } = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "partOf": {
    "@type": "WebSite",
    "name": "Rafael Abril Portfolio",
    "url": "https://rafaelabril.vercel.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://rafaelabril.vercel.app/search?q={search_term_string}",
      "query": "search_term_string",
    },
  },
}

/**
 * BreadcrumbList Schema — Navigation hierarchy
 * Updated dynamically based on current page in component files
 */
const breadcrumbSchema: { "@context": string; "@type": "BreadcrumbList"; itemListElement: Array<{ "@type": "ListItem"; position: number; name: string; item: any }> } = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: {
        "@type": "WebPage",
        "url": "https://rafaelabril.vercel.app/",
        "name": "Rafael Abril Portfolio",
      },
    },
  ],
}

/**
 * Person Schema — Updated with full social profiles
 */
const personSchema: {
  "@context": string
  "@type": "Person"
  name: string
  jobTitle: string
  url: string
  sameAs: string[]
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "email",
    areaServed: "Worldwide",
    availableLanguage: string[],
  }
  knowsAbout: string[]
  worksFor: string[]
} = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Raphaël Saint-Aubert Abril",
  jobTitle: "Sr. Product Manager & Digital Experience Designer",
  url: "https://rafaelabril.vercel.app",
  sameAs: [
    "https://linkedin.com/in/raphaelsaintaubert",
    "https://github.com/RafaelAbril",
    "https://twitter.com/Rafael_AbrilSA",
    "https://instagram.com/rafael.abril",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "email",
    areaServed: "Worldwide",
    availableLanguage: ["en", "fr", "es"],
  },
  knowsAbout: [
    "Product Management",
    "Digital Transformation",
    "UI/UX Design",
    "React Development",
    "Frontend Engineering",
    "Product Strategy",
    "Agile Coaching",
    "Cloud Solutions",
  ],
  worksFor: [
    "Rafael Abril Portfolio",
  ],
}

/**
 * ProfessionalOccupation Schema — Role and expertise details
 */
const professionalOccupationSchema: { "@context": string; "@type": "ProfessionalOccupation"; name: string; occupationalCategory: string; skills: string; occupationLocation: any } = {
  "@context": "https://schema.org",
  "@type": "ProfessionalOccupation",
  name: "Sr. Product Manager & Digital Experience Designer",
  occupationalCategory: "Product Management",
  skills: "Product Strategy, Frontend Engineering, UX/UI Design, Fintech & Payments, Agile Delivery",
  occupationLocation: {
    "@type": "Place",
    name: "Paris, France",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased"
        style={{ fontFamily: "var(--font-space-grotesk, 'Space Grotesk', system-ui, sans-serif)" }}>
        {/* ========== Structured Data Scripts ========== */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webPageSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalOccupationSchema),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
