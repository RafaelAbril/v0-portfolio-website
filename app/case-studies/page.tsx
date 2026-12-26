import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import caseStudies from "../../data/case-studies.json"

export const metadata: Metadata = {
  title: "Case Studies — Product Management & Fintech | Raphaël Saint-Aubert Abril",
  description:
    "Explore case studies across energy, banking APIs, fintech platforms, and B2B SaaS — product strategy, delivery, and measurable outcomes by Raphaël Saint-Aubert Abril.",
  keywords: [
    "product management case studies",
    "fintech case study",
    "banking API product",
    "product strategy",
    "digital transformation",
  ],
  alternates: { canonical: "https://rafaelabril.vercel.app/case-studies" },
  openGraph: {
    type: "website",
    url: "https://rafaelabril.vercel.app/case-studies",
    title: "Case Studies — Raphaël Saint-Aubert Abril",
    description: "Product strategy and delivery case studies across B2B services and fintech.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Case Studies — Raphaël Saint-Aubert Abril" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies — Raphaël Saint-Aubert Abril",
    description: "Product strategy and delivery case studies across B2B services and fintech.",
    images: ["/og-image.jpg"],
  },
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://rafaelabril.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://rafaelabril.vercel.app/case-studies" },
  ],
}

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#0369A1]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A]">Case Studies</span>
        </nav>

        <p className="section-label mb-3">Selected Work</p>
        <h1
          style={{
            fontFamily: "var(--font-heading, 'Archivo', sans-serif)",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "-0.04em",
            color: "#0F172A",
            lineHeight: 1.1,
          }}
        >
          Case Studies
        </h1>
        <p className="mt-4 text-[#64748B] max-w-2xl">
          In-depth looks at product strategy, platform design, and delivery across energy, banking, and fintech.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#0369A1] hover:shadow-md transition-all"
            >
              <div className="relative h-48 w-full bg-[#0F172A]">
                <Image
                  src={study.hero || "/placeholder.svg"}
                  alt={`${study.title} case study`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="text-xs text-[#64748B] mb-2">{study.period} • {study.company}</div>
                <h2 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#0369A1] transition-colors">
                  {study.title}
                </h2>
                <p className="text-sm font-medium text-[#0369A1] mt-1">{study.subtitle}</p>
                <p className="mt-3 text-[#64748B] line-clamp-3">{study.overview}</p>
                <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#0369A1]">
                  Read case study
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#E2E8F0] flex flex-wrap gap-6 text-sm">
          <Link href="/" className="text-[#0369A1] hover:underline">← Back to home</Link>
          <Link href="/blog" className="text-[#0369A1] hover:underline">Read the blog →</Link>
          <Link href="/#contact" className="text-[#0369A1] hover:underline">Get in touch →</Link>
        </div>
      </div>
    </div>
  )
}
