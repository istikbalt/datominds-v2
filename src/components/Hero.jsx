import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './Hero.css'

export default function Hero() {
  const { lang } = useLanguage()
  const t = content[lang].hero
  const services = content[lang].services.items

  return (
    <section className="hero bg-blueprint">
      <div className="hero__wrap wrap">
        <div className="hero__left">
          <div className="hero__kicker">
            <span className="hero__kicker-dot" />
            <span>{t.kicker}</span>
          </div>

          <h1 className="hero__title">
            {t.titleStart}
            <em>{t.titleEm}</em>
            {t.titleEnd}
          </h1>

          <p className="hero__lead">{t.lead}</p>
          <p className="hero__sub">{t.sub}</p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-fill">
              {t.primaryCta}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2.5 7h9M7 2.5l4.5 4.5L7 11.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="#live-lab" className="btn btn-outline">
              {t.secondaryCta}
            </a>
            <a
              href="/brosur.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline hero__pdf-btn"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {lang === 'tr' ? 'PDF Broşür (TR/EN)' : 'PDF Brochure (EN/TR)'}
            </a>
          </div>

          <div className="hero__metrics">
            {t.metrics.map((m) => (
              <div key={m.label} className="hero__metric">
                <span className="hero__metric-val">{m.val}</span>
                <span className="hero__metric-label">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__panel">
            <div className="hero__panel-head">
              <span className="hero__panel-tag">{t.indexLabel}</span>
              <span className="hero__panel-meta">{t.indexMeta}</span>
            </div>

            <div className="hero__panel-list">
              {services.map((s) => (
                <a key={s.code} href={`#service-${s.id}`} className="hero__panel-row">
                  <span className="hero__panel-num">{s.code}</span>
                  <span className="hero__panel-label">{s.short}</span>
                  <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6h7M6 2.5l3.5 3.5L6 9.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>

            <a href="#contact" className="hero__panel-cta">
              {t.indexCta}
            </a>
          </div>

          <div className="hero__loc">
            <span className="hero__loc-dot" />
            <div>
              <p className="hero__loc-title">{t.locationTitle}</p>
              <p className="hero__loc-sub">{t.locationSub}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
