import Link from "next/link"
import type { Metadata } from "next"
import blogPosts from "../../data/blog-posts.json"

export const metadata: Metadata = {
  title: "Blog — Product Management & Payments Insights | Raphaël Saint-Aubert Abril",
  description:
    "Practical articles on product organisation, product strategy, fintech, payment flows, and UX design by Raphaël Saint-Aubert Abril, Sr. Product Manager in Paris.",
  keywords: [
    "product management blog",
    "product strategy",
    "product organisation",
    "fintech insights",
    "payment flows",
    "digital transformation",
  ],
  alternates: { canonical: "https://rafaelabril.vercel.app/blog" },
  openGraph: {
    type: "website",
    url: "https://rafaelabril.vercel.app/blog",
    title: "Blog — Raphaël Saint-Aubert Abril",
    description: "Practical articles on product management, fintech, and digital experience design.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Raphaël Saint-Aubert Abril — Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Raphaël Saint-Aubert Abril",
    description: "Practical articles on product management, fintech, and digital experience design.",
    images: ["/og-image.jpg"],
  },
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://rafaelabril.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://rafaelabril.vercel.app/blog" },
  ],
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="max-w-4xl mx-auto">
        <p className="section-label mb-3">Insights</p>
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
          The Product Manager&apos;s Journal
        </h1>
        <p className="mt-4 text-[#64748B] max-w-2xl">
          Notes on product organisation, payments, and building digital products that last.
        </p>

        <div className="mt-12 space-y-6">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 hover:border-[#0369A1] transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mb-3">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <span aria-hidden="true">•</span>
                <span>{post.readingTime}</span>
                {post.categories.map((category) => (
                  <span
                    key={category}
                    className="px-2 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] font-medium"
                  >
                    {category}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A] mb-3">
                <Link href={`/blog/${post.slug}`} className="hover:text-[#0369A1] transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-[#64748B] mb-5">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-sm font-semibold text-[#0369A1] hover:underline inline-flex items-center"
              >
                Read article
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#E2E8F0] flex flex-wrap gap-6 text-sm">
          <Link href="/" className="text-[#0369A1] hover:underline">
            ← Back to home
          </Link>
          <Link href="/case-studies" className="text-[#0369A1] hover:underline">
            Browse case studies →
          </Link>
          <Link href="/#contact" className="text-[#0369A1] hover:underline">
            Get in touch →
          </Link>
        </div>
      </div>
    </div>
  )
}
