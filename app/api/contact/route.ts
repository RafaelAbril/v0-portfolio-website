import { NextResponse } from "next/server"

// 5 requests per 10 minutes per IP. A process-local Map is best effort only
// on serverless; when Upstash REST env vars are present, use Redis instead.
const WINDOW_SECONDS = 10 * 60
const MAX_REQUESTS = 5
const hits = new Map<string, number[]>()

const redisUrl = process.env.UPSTASH_REDIS_REST_URL
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN

async function rateLimited(ip: string): Promise<boolean> {
  if (redisUrl && redisToken) {
    try {
      const key = `contact:rate:${ip}`
      const res = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, WINDOW_SECONDS, "NX"],
        ]),
      })
      if (!res.ok) return false // fail open: never block a real message
      const result = (await res.json()) as Array<{ result?: number }>
      return (result[0]?.result ?? 0) > MAX_REQUESTS
    } catch {
      return false
    }
  }

  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_SECONDS * 1000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_REQUESTS
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max)

export async function POST(request: Request) {
  const webhookUrl = process.env.CARGO_WEBHOOK_URL
  const cargoToken = process.env.CARGO_API_TOKEN
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"

  if (await rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  // Honeypot: real visitors never fill the hidden "website" field. Pretend success for bots.
  if (clean(body.website, 200)) {
    return NextResponse.json({ success: true, message: "Message received" }, { status: 200 })
  }

  const name = clean(body.name, 100)
  const email = clean(body.email, 200)
  const company = clean(body.company, 150)
  const message = clean(body.message, 5000)

  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 })
  }

  if (!webhookUrl) {
    // Never log visitor data or the webhook URL.
    console.error("Contact form: CARGO_WEBHOOK_URL is not set")
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 })
  }

  // Cargo's ingest webhook takes one flat object (or a flat array). It does
  // not unwrap an envelope such as { records: [...] } — that would create a
  // single useless row with a stringified "records" column. Do not send an
  // id either: Cargo generates _ingest_id server-side and rejects inserts
  // that carry one.
  const payload = {
    name,
    email,
    company,
    message,
    utm_source: clean(body.utm_source, 100),
    utm_medium: clean(body.utm_medium, 100),
    utm_campaign: clean(body.utm_campaign, 100),
    created_at: new Date().toISOString(),
    // The Cargo model also carries empty custom__* columns that the UI shows;
    // populate them so the table doesn't display null cells.
    custom__name: name,
    custom__email: email,
    custom__company: company,
    custom__message: message,
  }

  // Cargo accepts the token as an Authorization: Basic header as well as a
  // ?token= query param. Send it as a header so the secret never appears in
  // fetch URLs or logs. Works with the existing CARGO_WEBHOOK_URL unchanged;
  // CARGO_API_TOKEN is an optional fallback for tokenless URLs.
  let deliveryUrl = webhookUrl
  const headers: Record<string, string> = { "Content-Type": "application/json" }
  try {
    const parsed = new URL(deliveryUrl)
    const token = parsed.searchParams.get("token") ?? cargoToken
    if (token) {
      headers.Authorization = `Basic ${token}`
      parsed.searchParams.delete("token")
      deliveryUrl = parsed.toString()
    }
  } catch {
    // Keep the configured URL as-is if it is not fully qualified.
  }

  try {
    const res = await fetch(deliveryUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    })
    if (!res.ok) {
      console.error("Contact form: webhook returned status", res.status)
      return NextResponse.json({ error: "Could not deliver message" }, { status: 502 })
    }
  } catch {
    console.error("Contact form: webhook request failed")
    return NextResponse.json({ error: "Could not deliver message" }, { status: 502 })
  }

  return NextResponse.json({ success: true, message: "Message received" }, { status: 200 })
}
