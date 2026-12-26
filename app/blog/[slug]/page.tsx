import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import blogPosts from "../../../data/blog-posts.json"

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return { title: "Article Not Found | Raphaël Saint-Aubert Abril" }
  }

  return {
    title: `${post.title} | Raphaël Saint-Aubert Abril`,
    description: post.excerpt,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    alternates: { canonical: `https://rafaelabril.vercel.app/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `https://rafaelabril.vercel.app/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/og-image.jpg"],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    notFound()
  }

  const url = `https://rafaelabril.vercel.app/blog/${post.slug}`

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: "https://rafaelabril.vercel.app/og-image.jpg",
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://rafaelabril.vercel.app",
      jobTitle: "Sr. Product Manager",
    },
    publisher: {
      "@type": "Person",
      name: post.author,
      url: "https://rafaelabril.vercel.app",
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.keywords.join(", "),
    articleSection: post.categories.join(", "),
    inLanguage: "en",
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://rafaelabril.vercel.app/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://rafaelabril.vercel.app/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-24 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <article className="max-w-3xl mx-auto pb-16">
        <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#0369A1]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-[#0369A1]">Blog</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A]">{post.title}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mb-4">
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

        <h1
          style={{
            fontFamily: "var(--font-heading, 'Archivo', sans-serif)",
            fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3.25rem)",
            letterSpacing: "-0.04em",
            color: "#0F172A",
            lineHeight: 1.1,
          }}
        >
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-[#64748B]">{post.excerpt}</p>
        <p className="mt-4 text-sm text-[#64748B]">By {post.author}</p>

        <div className="mt-10 bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-10 space-y-6 text-[#334155] leading-relaxed">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link href="/blog" className="text-[#0369A1] hover:underline">
            ← All articles
          </Link>
          <Link href="/#contact" className="btn-accent !py-2 !px-4 !text-xs">
            Discuss your product →
          </Link>
        </div>
      </article>
    </div>
  )
}
