'use client'

import { useActionState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react'
import { submitContact, type ContactState } from '@/app/contact/actions'
import { budgetOptions, contactMethods, services } from '@/lib/services'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const initial: ContactState = { status: 'idle' }

const inputClass =
  'w-full rounded-lg border border-border bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent aria-[invalid=true]:border-destructive'

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string
  label: string
  error?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [state, action, pending] = useActionState(submitContact, initial)
  const e = state.errors ?? {}
  const aria = (name: string) => ({
    'aria-invalid': e[name] ? true : undefined,
    'aria-describedby': e[name] ? `${name}-error` : undefined,
  })

  useEffect(() => {
    if (state.status === 'success') track('generate_lead', { form: 'contact' })
  }, [state])

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-2xl border border-accent/40 bg-card p-8 md:p-10">
        <CheckCircle2 className="size-10 text-accent" aria-hidden />
        <h2 className="font-display text-2xl font-bold">Message received</h2>
        <p className="leading-relaxed text-muted-foreground">{state.message}</p>
        <Link href="/portfolio" className="font-semibold text-accent underline underline-offset-4">
          Browse our work while you wait
        </Link>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="relative flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required error={e.name}>
          <input id="name" name="name" autoComplete="name" required className={inputClass} {...aria('name')} />
        </Field>
        <Field id="business" label="Business name" error={e.business}>
          <input id="business" name="business" autoComplete="organization" className={inputClass} {...aria('business')} />
        </Field>
        <Field id="phone" label="Phone number" required error={e.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" required className={inputClass} {...aria('phone')} />
        </Field>
        <Field id="email" label="Email address" required error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} {...aria('email')} />
        </Field>
        <Field id="service" label="Service required" required error={e.service}>
          <select id="service" name="service" defaultValue={defaultService ?? ''} required className={inputClass} {...aria('service')}>
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s.slug}>{s.name}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </Field>
        <Field id="budget" label="Budget range" required error={e.budget}>
          <select id="budget" name="budget" defaultValue="" required className={inputClass} {...aria('budget')}>
            <option value="" disabled>
              Choose a range
            </option>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3" aria-describedby={e.method ? 'method-error' : undefined}>
        <legend className="text-sm font-medium">
          Preferred contact method<span className="text-accent"> *</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {contactMethods.map((m, i) => (
            <label
              key={m}
              className="cursor-pointer rounded-full border border-border px-4 py-2 text-sm has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-accent-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
            >
              <input type="radio" name="method" value={m} defaultChecked={i === 0} className="sr-only" />
              {m}
            </label>
          ))}
        </div>
        {e.method && (
          <p id="method-error" className="text-sm text-destructive">
            {e.method}
          </p>
        )}
      </fieldset>

      <Field id="message" label="Project details" required error={e.message}>
        <textarea id="message" name="message" rows={5} required className={cn(inputClass, 'resize-y')} placeholder="Tell us about your business and goals" {...aria('message')} />
      </Field>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input type="checkbox" name="consent" className="mt-1 size-4 accent-[var(--accent)]" {...aria('consent')} />
          <span>
            I agree that Digiventra may contact me about this enquiry, as described in the{' '}
            <Link href="/privacy-policy" className="text-foreground underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {e.consent && (
          <p id="consent-error" className="text-sm text-destructive">
            {e.consent}
          </p>
        )}
      </div>

      {state.status === 'error' && state.message && (
        <p role="alert" className="rounded-lg border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-opacity disabled:opacity-60"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Sending
          </>
        ) : (
          <>
            Send enquiry <ArrowUpRight className="size-4" aria-hidden />
          </>
        )}
      </button>
    </form>
  )
}
