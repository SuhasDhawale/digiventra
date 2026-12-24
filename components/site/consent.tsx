'use client'

import Script from 'next/script'
import Link from 'next/link'
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

type Consent = { analytics: boolean; marketing: boolean }
const STORAGE_KEY = 'dv-consent-v1'
const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

const ConsentContext = createContext<{ openPreferences: () => void }>({
  openPreferences: () => {},
})

export function useConsent() {
  return useContext(ConsentContext)
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(null)
  const [ready, setReady] = useState(false)
  const [showBanner, setShowBanner] = useState(false)
  const [showPrefs, setShowPrefs] = useState(false)
  const [draft, setDraft] = useState<Consent>({ analytics: false, marketing: false })

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Consent
        setConsent(parsed)
        setDraft(parsed)
      } else {
        setShowBanner(true)
      }
    } catch {
      setShowBanner(true)
    }
    setReady(true)
  }, [])

  const save = useCallback((value: Consent) => {
    setConsent(value)
    setDraft(value)
    setShowBanner(false)
    setShowPrefs(false)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    } catch {}
  }, [])

  const openPreferences = useCallback(() => {
    setShowPrefs(true)
    setShowBanner(true)
  }, [])

  return (
    <ConsentContext.Provider value={{ openPreferences }}>
      {children}

      {ready && consent?.analytics && GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {ready && consent?.analytics && GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {ready && consent?.marketing && PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-labelledby="consent-title"
          aria-describedby="consent-desc"
          className="glass fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-xl border border-border p-5 shadow-2xl md:bottom-6"
        >
          <h2 id="consent-title" className="font-display text-base font-semibold">
            Your privacy, your choice
          </h2>
          <p id="consent-desc" className="mt-1 text-sm leading-relaxed text-muted-foreground">
            We use essential cookies to run this site. With your permission we also use
            analytics and marketing cookies to understand visits and improve our services.{' '}
            <Link href="/cookie-policy" className="text-accent underline underline-offset-4">
              Cookie Policy
            </Link>
          </p>

          {showPrefs && (
            <fieldset className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
              <legend className="sr-only">Cookie preferences</legend>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" checked disabled className="mt-1 accent-[#075bff]" />
                <span>
                  <strong className="font-semibold">Essential</strong>
                  <span className="block text-muted-foreground">
                    Required for the site to work. Always on.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={draft.analytics}
                  onChange={(e) => setDraft((d) => ({ ...d, analytics: e.target.checked }))}
                  className="mt-1 accent-[#075bff]"
                />
                <span>
                  <strong className="font-semibold">Analytics</strong>
                  <span className="block text-muted-foreground">
                    Google Analytics and Tag Manager to measure visits and enquiries.
                  </span>
                </span>
              </label>
              <label className="flex items-start gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={draft.marketing}
                  onChange={(e) => setDraft((d) => ({ ...d, marketing: e.target.checked }))}
                  className="mt-1 accent-[#075bff]"
                />
                <span>
                  <strong className="font-semibold">Marketing</strong>
                  <span className="block text-muted-foreground">
                    Meta Pixel and ad conversion tracking.
                  </span>
                </span>
              </label>
            </fieldset>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => save({ analytics: true, marketing: true })}>
              Accept All
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => save({ analytics: false, marketing: false })}
            >
              Reject Non-Essential
            </Button>
            {showPrefs ? (
              <Button size="sm" variant="ghost" onClick={() => save(draft)}>
                Save Preferences
              </Button>
            ) : (
              <Button size="sm" variant="ghost" onClick={() => setShowPrefs(true)}>
                Manage Preferences
              </Button>
            )}
          </div>
        </div>
      )}
    </ConsentContext.Provider>
  )
}
