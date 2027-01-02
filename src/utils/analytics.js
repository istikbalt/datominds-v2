const GA_ID = import.meta.env.VITE_GA_ID || ''
const ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID || ''
const ADS_LEAD_LABEL = import.meta.env.VITE_GOOGLE_ADS_LEAD_LABEL || ''

let initialized = false

export function initAnalytics() {
  if (initialized || typeof window === 'undefined') return
  const primaryId = GA_ID || ADS_ID
  if (!primaryId) return

  initialized = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())

  if (GA_ID) {
    window.gtag('config', GA_ID, { anonymize_ip: true })
  }
  if (ADS_ID) {
    window.gtag('config', ADS_ID)
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`
  document.head.appendChild(script)
}

export function trackLeadSubmission({ lang = 'en', servicesCount = 0 } = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'generate_lead',
    lead_language: lang,
    selected_services_count: servicesCount,
  })

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'contact',
      event_label: lang,
      value: servicesCount || 1,
    })

    if (ADS_ID && ADS_LEAD_LABEL) {
      window.gtag('event', 'conversion', {
        send_to: `${ADS_ID}/${ADS_LEAD_LABEL}`,
      })
    }
  }
}
