import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = typeof body?.name === 'string' ? body.name.trim() : ''
    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    const subject = typeof body?.subject === 'string' ? body.subject.trim() : ''
    const message = typeof body?.message === 'string' ? body.message.trim() : ''
    const website = typeof body?.website === 'string' ? body.website.trim() : ''

    if (website) {
      return NextResponse.json({ success: true, message: 'Email sent successfully' })
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Mail delivery system not configured' },
        { status: 503 }
      )
    }

    const resend = new Resend(apiKey)

    const safeName = escapeHtml(name)
    const safeEmail = escapeHtml(email)
    const safeSubject = escapeHtml(subject)
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>')

    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['sagnik.saha.raptor@gmail.com'],
      reply_to: email,
      subject: `[disavowed913] ${subject}`,
      html: `
        <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;background:#0b0a09;color:#ece5db;padding:32px;border-radius:12px;border:1px solid rgba(236,229,219,0.12);max-width:600px;margin:0 auto;">
          <p style="color:#e8643a;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;margin:0 0 12px;">disavowed913 · Inbound Inquiry</p>
          <h2 style="margin:0 0 24px;font-weight:500;font-size:20px;color:#ece5db;">${safeSubject}</h2>
          <div style="margin-bottom:16px;padding:14px;background:#151312;border-radius:8px;border-left:3px solid #e8643a;">
            <div style="font-size:11px;color:#a39a90;text-transform:uppercase;margin-bottom:4px;">From</div>
            <div style="font-size:14px;color:#ece5db;">${safeName} &lt;${safeEmail}&gt;</div>
          </div>
          <div style="padding:16px;background:#151312;border-radius:8px;border:1px solid rgba(236,229,219,0.08);font-size:14px;line-height:1.6;color:#ece5db;">
            ${safeMessage}
          </div>
        </div>
      `,
    })

    if (error) {
      console.error('Resend API error:', error)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: 'Email sent successfully' })
  } catch (error) {
    console.error('Error sending email:', error)
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
