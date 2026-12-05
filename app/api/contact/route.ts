import { NextRequest, NextResponse } from 'next/server'

// Sends the message to a private inbox through Resend. The destination address lives only in
// server-side env vars (CONTACT_TO, RESEND_API_KEY, optional CONTACT_FROM) and is never sent to the browser.
const hits = new Map<string, number[]>()

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    const now = Date.now()
    const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000)
    if (recent.length >= 3) return NextResponse.json({ error: 'Too many messages. Please try again later.' }, { status: 429 })
    hits.set(ip, [...recent, now])

    const { name, email, message, website } = await req.json()
    if (website) return NextResponse.json({ ok: true }) // honeypot: bots fill the hidden field

    const n = String(name || '').trim().slice(0, 100)
    const e = String(email || '').trim().slice(0, 200)
    const m = String(message || '').trim().slice(0, 4000)
    if (!n || !m || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      return NextResponse.json({ error: 'Please fill in your name, a valid email and a message.' }, { status: 400 })
    }

    const key = process.env.RESEND_API_KEY
    const to = process.env.CONTACT_TO
    if (!key || !to) return NextResponse.json({ error: 'The contact form is not available right now.' }, { status: 503 })

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Freelance Price Calculator <onboarding@resend.dev>',
        to: [to],
        reply_to: e,
        subject: `Site message from ${n}`,
        text: `From: ${n} <${e}>\n\n${m}`,
      }),
    })
    if (!res.ok) return NextResponse.json({ error: 'Sorry, the message could not be sent.' }, { status: 502 })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Sorry, something went wrong.' }, { status: 500 })
  }
}
