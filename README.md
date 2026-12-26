# Raphaël Saint-Aubert Abril — Product Manager & Digital Experience Designer Portfolio

[![Live site](https://img.shields.io/badge/Live-rafaelabril.vercel.app-black?style=for-the-badge&logo=vercel)](https://rafaelabril.vercel.app)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/1yXOQHE1jjy)

## Overview

Portfolio website for **Raphaël Saint-Aubert Abril**, a Senior Product Manager and Digital Experience Designer based in **Paris, France**. Built with Next.js and automatically synced with [v0.app](https://v0.app) deployments.

The site covers 10+ years of product strategy, frontend engineering, and customer experience work for B2B services, fintech, and payment providers — along with case studies, service offerings, a contact form, and insights.

## Topics & Keywords

`product-manager` · `product-management` · `digital-transformation` · `digital-strategy` · `ui-ux` · `frontend-engineering` · `fintech` · `payments` · `nextjs` · `portfolio` · `paris` · `france` · `saas`

## Routes

- `/` — Home, experience, skills, services, photography, contact
- `/case-studies` — Case study index
- `/case-studies/[slug]` — Individual case studies
- `/blog` — Product management & payments articles
- `/blog/[slug]` — Individual articles
- `/payment/return` — Stripe checkout return
- `/sitemap.xml`, `/robots.txt` — SEO crawl files

## Deployment

Live at **[https://rafaelabril.vercel.app](https://rafaelabril.vercel.app)**.

Environment variables required on Vercel:
- `CARGO_WEBHOOK_URL` — Cargo ingest webhook (token is extracted into an Authorization header)
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` — shared rate limiting for `/api/contact` (optional; in-memory fallback when unset)
- Stripe keys for the service checkout flow

## Build locally

```bash
pnpm install
pnpm build
```

## Build your app

Continue building your app on **[v0.app](https://v0.app/chat/projects/1yXOQHE1jjy)** — changes are automatically pushed to this repository and deployed by Vercel.
