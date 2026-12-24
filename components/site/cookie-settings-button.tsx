'use client'

import { useConsent } from './consent'

export function CookieSettingsButton() {
  const { openPreferences } = useConsent()
  return (
    <button type="button" onClick={openPreferences} className="hover:text-foreground">
      Cookie Settings
    </button>
  )
}
