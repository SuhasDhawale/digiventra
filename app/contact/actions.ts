'use server'

import { headers } from 'next/headers'
import { z } from 'zod'
import { budgetOptions, contactMethods, services } from '@/lib/services'
import { site } from '@/lib/site'
import { escapeHtml, getTransporter, mailConfigured } from '@/lib/mail'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<string, string>>
}

const serviceNames: [string, ...string[]] = ['Not sure yet', ...services.map((s) => s.name)]

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  business: z.string().trim().max(120).optional().default(''),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,16}$/, 'Please enter a valid phone number'),
  email: z.email('Please enter a valid email').max(120),
  service: z.enum(serviceNames, 'Please choose a service'),
  budget: z.enum(budgetOptions, 'Please choose a budget range'),
  method: z.enum(contactMethods, 'Please choose how we should contact you'),
  message: z.string().trim().min(10, 'Please tell us a little more (at least 10 characters)').max(2000),
  consent: z.literal('on', 'Please agree so we can contact you'),
})

const recent = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

function rateLimited(key: string) {
  const now = Date.now()
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(key, hits)
  return hits.length > MAX_PER_WINDOW
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (formData.get('website')) return { status: 'success', message: 'Thank you! We will be in touch soon.' }

  const parsed = contactSchema.safeParse({
    name: formData.get('name'),
    business: formData.get('business') ?? '',
    phone: formData.get('phone'),
    email: formData.get('email'),
    service: formData.get('service'),
    budget: formData.get('budget'),
    method: formData.get('method'),
    message: formData.get('message'),
    consent: formData.get('consent'),
  })

  if (!parsed.success) {
    const errors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      errors[key] ??= issue.message
    }
    return { status: 'error', message: 'Please check the highlighted fields.', errors }
  }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) {
    return { status: 'error', message: 'Too many messages in a short time. Please try again later or WhatsApp us.' }
  }

  if (!mailConfigured()) {
    console.error('[contact] GMAIL_USER / GMAIL_APP_PASSWORD missing; enquiry not sent')
    return {
      status: 'error',
      message: 'Our form is temporarily unavailable. Please WhatsApp or call us instead.',
    }
  }

  const d = parsed.data
  const rows: [string, string][] = [
    ['Name', d.name],
    ['Business', d.business || '—'],
    ['Phone', d.phone],
    ['Email', d.email],
    ['Service', d.service],
    ['Budget', d.budget],
    ['Preferred contact', d.method],
  ]
  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
    )
    .join('')
  const messageHtml = escapeHtml(d.message).replace(/\n/g, '<br>')
  const from = `"${site.name} Website" <${process.env.GMAIL_USER}>`

  try {
    const mailer = getTransporter()
    await mailer.sendMail({
      from,
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: d.email,
      subject: `New enquiry: ${d.service} — ${d.name}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${d.message}`,
      html: `<h2 style="font-family:sans-serif">New website enquiry</h2><table style="font-family:sans-serif;font-size:14px">${table}</table><p style="font-family:sans-serif;font-size:14px"><strong>Message</strong><br>${messageHtml}</p>`,
    })

    await mailer
      .sendMail({
        from,
        to: d.email,
        replyTo: site.email,
        subject: `Thanks for contacting ${site.name}`,
        text: `Hi ${d.name},\n\nThank you for reaching out to Digiventra about ${d.service}. We have received your message and will contact you by ${d.method.toLowerCase()} shortly.\n\nNeed a faster reply? WhatsApp us at ${site.phoneDisplay}.\n\nTeam Digiventra\n${site.url}`,
        html: `<div style="font-family:sans-serif;font-size:15px;line-height:1.6;color:#111"><p>Hi ${escapeHtml(d.name)},</p><p>Thank you for reaching out to <strong>Digiventra</strong> about <strong>${escapeHtml(d.service)}</strong>. We have received your message and will contact you by ${escapeHtml(d.method.toLowerCase())} shortly.</p><p>Need a faster reply? WhatsApp us at <a href="https://wa.me/${site.whatsappNumber}">${site.phoneDisplay}</a>.</p><p>Team Digiventra<br><a href="${site.url}">${site.url}</a></p></div>`,
      })
      .catch((err: unknown) => console.error('[contact] auto-reply failed', err))
  } catch (err) {
    console.error('[contact] send failed', err)
    return {
      status: 'error',
      message: 'We could not send your message right now. Please WhatsApp or call us instead.',
    }
  }

  return { status: 'success', message: `Thank you, ${d.name}! We have received your enquiry and sent a confirmation to ${d.email}.` }
}
