import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
})

const STORAGE_KEY = 'datominds_lang_choice'

function detectInitialLang() {
  if (typeof window === 'undefined') return 'en'

  const path = (window.location.pathname || '').toLowerCase()
  if (path === '/tr' || path.startsWith('/tr/')) {
    return 'tr'
  }

  const params = new URLSearchParams(window.location.search)
  const urlLang = (params.get('lang') || '').toLowerCase()
  if (urlLang === 'tr' || urlLang === 'en') {
    return urlLang
  }

  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'tr' || saved === 'en') {
    return saved
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    if (tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul') {
      return 'tr'
    }
  } catch {
    // ignore
  }

  const navLang = (navigator.language || '').toLowerCase()
  if (navLang.startsWith('tr')) {
    return 'tr'
  }

  return 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'tr'
        ? 'Datominds — İşletmeniz İçin Dijital Çözümler, E-Ticaret ve Otomasyon'
        : 'Datominds — Digital Solutions, E-commerce & Automation'
  }, [lang])

  useEffect(() => {
    const path = (window.location.pathname || '').toLowerCase()
    const params = new URLSearchParams(window.location.search)
    const urlLang = (params.get('lang') || '').toLowerCase()
    const saved = window.localStorage.getItem(STORAGE_KEY)

    // Only query IP geo when user hasn't opened /tr, forced ?lang, or saved a language
    if (
      path === '/tr' ||
      path.startsWith('/tr/') ||
      urlLang === 'tr' ||
      urlLang === 'en' ||
      saved === 'tr' ||
      saved === 'en'
    ) {
      return
    }

    let cancelled = false
    fetch('/api/geo')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || !data.country) return
        const geoLang = data.country === 'TR' ? 'tr' : 'en'
        setLangState(geoLang)
      })
      .catch(() => {
        // Local dev or offline fallback: keep client-side heuristic
      })

    return () => {
      cancelled = true
    }
  }, [])

  const setLang = (nextLang) => {
    if (nextLang !== 'tr' && nextLang !== 'en') return
    setLangState(nextLang)
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang)
      const url = new URL(window.location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', nextLang)
        window.history.replaceState({}, '', url.toString())
      }
    } catch {
      // ignore
    }
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
