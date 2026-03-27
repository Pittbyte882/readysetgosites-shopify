import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/config/site'

// POST /api/newsletter
// Body: { email: string, name?: string }
// ── TODO: Hook up your email provider ─────────────────────────────────────
// Options:
//   Resend:    https://resend.com  — set RESEND_API_KEY in .env.local
//   Klaviyo:   set KLAVIYO_API_KEY + KLAVIYO_LIST_ID in .env.local
//   Mailchimp: set MAILCHIMP_API_KEY + MAILCHIMP_LIST_ID in .env.local
// ──────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY

    // ── If no API key configured, return success for dev/preview ──
    if (!apiKey) {
      console.log(`[Newsletter] Signup received (no API key): ${email}`)
      return NextResponse.json({ success: true, dev: true })
    }

    // ── Notify store owner ────────────────────────────────────────
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from:    `${siteConfig.name} <${process.env.FROM_EMAIL ?? siteConfig.email}>`,
        to:      [process.env.NOTIFY_EMAIL ?? siteConfig.email],
        subject: `New Newsletter Signup — ${email}`,
        html:    `<p><strong>${name ?? 'A visitor'}</strong> subscribed: <a href="mailto:${email}">${email}</a></p>`,
      }),
    })

    // ── Welcome email to subscriber ───────────────────────────────
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from:    `${siteConfig.name} <${process.env.FROM_EMAIL ?? siteConfig.email}>`,
        to:      [email],
        subject: `Welcome to ${siteConfig.name}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1f1e1c">
            <div style="padding:40px;background:#f9f8f6;text-align:center;border-bottom:1px solid #e5e3de">
              <h1 style="font-family:Georgia,serif;font-size:28px;margin:0;letter-spacing:0.1em">
                ${siteConfig.name}
              </h1>
              <p style="color:#6b6963;font-size:13px;margin:6px 0 0;letter-spacing:0.08em">
                ${siteConfig.tagline}
              </p>
            </div>
            <div style="padding:40px;background:#ffffff">
              <p style="font-family:Georgia,serif;font-size:20px;font-style:italic">
                Welcome${name ? `, ${name.split(' ')[0]}` : ''}
              </p>
              <p style="color:#6b6963;line-height:1.8">
                Thank you for joining the ${siteConfig.name} community. You'll be the first to know about new collections, exclusive offers, and curated inspiration for your home.
              </p>
              <div style="margin:32px 0;text-align:center">
                <a href="${siteConfig.url}/shop"
                   style="display:inline-block;background:#1f1e1c;color:#ffffff;padding:14px 36px;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;text-decoration:none">
                  Explore the Collection
                </a>
              </div>
              <p style="font-size:12px;color:#9c9890;text-align:center">
                ${siteConfig.email} &nbsp;·&nbsp; ${siteConfig.url}
              </p>
            </div>
          </div>
        `,
      }),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[Newsletter API] Error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}