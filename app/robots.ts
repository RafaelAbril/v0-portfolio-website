import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/n8n/"],
    },
    sitemap: "https://rafaelabril.vercel.app/sitemap.xml",
  }
}
