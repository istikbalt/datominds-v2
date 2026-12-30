import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './Services.css'

export default function Services({ onSelectService }) {
  const { lang } = useLanguage()
  const t = content[lang].services

  const handlePick = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle)
    }
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="svc" id="services">
      <div className="wrap">
        <div className="svc__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="svc__title">{t.title}</h2>
          <p className="svc__desc">{t.desc}</p>
        </div>

        <div className="svc__grid">
          {t.items.map((s) => (
            <article
              key={s.id}
              id={`service-${s.id}`}
              className={`svc__card svc__card--${s.accent}`}
            >
              <div className="svc__card-top">
                <span className="svc__code">{s.code}</span>
                <button
                  type="button"
                  className="svc__pick"
                  onClick={() => handlePick(s.title)}
                >
                  {lang === 'tr' ? '+ Kapsama ekle' : '+ Add to scope'}
                </button>
              </div>

              <h3 className="svc__card-title">{s.title}</h3>
              <p className="svc__card-tagline">{s.tagline}</p>

              <ul className="svc__bullets">
                {s.bullets.map((b, idx) => (
                  <li key={idx}>
                    <span className="svc__arrow" aria-hidden="true">→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="svc__foot">
          <p>{t.footText}</p>
          <div className="svc__foot-actions">
            <a
              href="/brosur.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              {lang === 'tr' ? '↓ PDF Hizmet Broşürü (TR/EN)' : '↓ PDF Service Brochure (EN/TR)'}
            </a>
            <a href="#contact" className="btn btn-fill">
              {t.footCta}
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path
                  d="M2 6.5h9M6.5 2l4.5 4.5L6.5 11"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
