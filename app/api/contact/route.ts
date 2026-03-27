import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/config/site'

// POST /api/contact
// Body: { name, email, subject, message, phone? }
// ── TODO: Set these in .env.local ─────────────────────────────────────────
//   RESEND_API_KEY=re_xxxx
//   FROM_EMAIL=noreply@yourdomain.com
//   NOTIFY_EMAIL=you@yourdomain.com
// ──────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message, phone } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      )
    }

    if (!email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY

    if (!apiKey) {
      console.log(`[Contact] Message received (no API key): ${email} — ${subject}`)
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
        from:     `${siteConfig.name} <${process.env.FROM_EMAIL ?? siteConfig.email}>`,
        to:       [process.env.NOTIFY_EMAIL ?? siteConfig.email],
        reply_to: email,
        subject:  `Contact Form: ${subject ?? 'General Inquiry'} — ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1f1e1c">
            <div style="padding:24px 32px;background:#f9f8f6;border-bottom:2px solid #1f1e1c">
              <h2 style="font-family:Georgia,serif;margin:0;letter-spacing:0.05em">
                ${siteConfig.name} — New Message
              </h2>
            </div>
            <div style="padding:32px;background:#ffffff;border:1px solid #e5e3de">
              <table style="width:100%;font-size:14px;border-collapse:collapse">
                <tr>
                  <td style="padding:8px 16px 8px 0;color:#6b6963;white-space:nowrap;font-weight:500">Name</td>
                  <td style="padding:8px 0">${name}</td>
                </tr>
                <tr>
                  <td style="padding:8px 16px 8px 0;color:#6b6963;font-weight:500">Email</td>
                  <td style="padding:8px 0"><a href="mailto:${email}" style="color:#1f1e1c">${email}</a></td>
                </tr>
                ${phone ? `
                <tr>
                  <td style="padding:8px 16px 8px 0;color:#6b6963;font-weight:500">Phone</td>
                  <td style="padding:8px 0">${phone}</td>
                </tr>` : ''}
                ${subject ? `
                <tr>
                  <td style="padding:8px 16px 8px 0;color:#6b6963;font-weight:500">Subject</td>
                  <td style="padding:8px 0">${subject}</td>
                </tr>` : ''}
              </table>
              <div style="margin-top:24px;padding:20px;background:#f9f8f6;border-left:3px solid #1f1e1c">
                <p style="font-size:12px;color:#6b6963;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em">Message</p>
                <p style="font-size:14px;line-height:1.8;margin:0">${message}</p>
              </div>
              <div style="margin-top:24px">
                <a href="mailto:${email}"
                   style="display:inline-block;background:#1f1e1c;color:#ffffff;padding:10px 24px;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;text-decoration:none">
                  Reply to ${name.split(' ')[0]}
                </a>
              </div>
            </div>
          </div>
        `,
      }),
    })

    // ── Auto-reply to customer ────────────────────────────────────
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from:    `${siteConfig.name} <${process.env.FROM_EMAIL ?? siteConfig.email}>`,
        to:      [email],
        subject: `We received your message — ${siteConfig.name}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1f1e1c">
            <div style="padding:40px;background:#f9f8f6;text-align:center;border-bottom:1px solid #e5e3de">
              <h1 style="font-family:Georgia,serif;font-size:28px;margin:0;letter-spacing:0.1em">
                ${siteConfig.name}
              </h1>
            </div>
            <div style="padding:40px;background:#ffffff">
              <p style="font-family:Georgia,serif;font-size:20px;font-style:italic">
                Thank you, ${name.split(' ')[0]}.
              </p>
              <p style="color:#6b6963;line-height:1.8">
                We've received your message and will get back to you within 24 hours. In the meantime, feel free to browse our latest collection.
              </p>
              <div style="margin:32px 0;padding:20px;background:#f9f8f6">
                <p style="font-size:12px;color:#6b6963;margin:0 0 6px;text-transform:uppercase;letter-spacing:0.1em">Your message</p>
                <p style="font-size:14px;line-height:1.7;margin:0;color:#1f1e1c">${message}</p>
              </div>
              <div style="text-align:center">
                <a href="${siteConfig.url}/shop"
                   style="display:inline-block;background:#1f1e1c;color:#ffffff;padding:14px 36px;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;text-decoration:none">
                  Continue Shopping
                </a>
              </div>
            </div>
          </div>
        `,
      }),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[Contact API] Error:', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}