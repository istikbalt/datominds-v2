import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './Projects.css'

export default function Projects() {
  const { lang } = useLanguage()
  const t = content[lang].work
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [activeCat, setActiveCat] = useState('all')

  useEffect(() => {
    if (!archiveOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setArchiveOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [archiveOpen])

  const filteredArchive =
    activeCat === 'all'
      ? t.archiveModal.items
      : t.archiveModal.items.filter((item) => item.cat === activeCat)

  const getCount = (catId) =>
    catId === 'all'
      ? t.archiveModal.items.length
      : t.archiveModal.items.filter((item) => item.cat === catId).length

  return (
    <section className="proj" id="projects">
      <div className="wrap">
        <div className="proj__head">
          <div className="proj__head-left">
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="proj__title">{t.title}</h2>
            <p className="proj__desc">{t.desc}</p>
          </div>
          <div className="proj__head-right">
            <button
              type="button"
              className="btn btn-outline proj__archive-btn"
              onClick={() => {
                setActiveCat('all')
                setArchiveOpen(true)
              }}
            >
              <span>{t.archiveBtn}</span>
              <span className="proj__archive-pill">{t.archiveCount}</span>
            </button>
          </div>
        </div>

        <div className="proj__grid">
          {t.featured.map((p, idx) => (
            <article key={p.id} className="proj__card">
              <div className="proj__card-top">
                <div className="proj__identity">
                  {p.logo ? (
                    <div className="proj__logo-box">
                      <img src={p.logo} alt={p.brand} loading="lazy" />
                    </div>
                  ) : (
                    <div className="proj__monogram">{p.badgeText}</div>
                  )}
                  <div>
                    <span className="proj__sector">{p.sector}</span>
                    <p className="proj__brand">{p.brand}</p>
                  </div>
                </div>
                <span className="proj__num">{String(idx + 1).padStart(2, '0')}</span>
              </div>

              <h3 className="proj__card-title">{p.title}</h3>
              <p className="proj__card-summary">{p.summary}</p>

              <ul className="proj__highlights">
                {p.highlights.map((h, i) => (
                  <li key={i}>
                    <span className="proj__dot" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="proj__card-foot">
                <div className="proj__tags">
                  {p.tags.map((tag) => (
                    <span key={tag} className="proj__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {p.secondaryLogos && (
                  <div className="proj__mini-logos">
                    {p.secondaryLogos.map((logoObj) => (
                      <img
                        key={logoObj.src}
                        src={logoObj.src}
                        alt={logoObj.alt}
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}

                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj__link"
                  >
                    <span>{t.visitLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="proj__bottom-bar">
          <p>
            {lang === 'tr'
              ? 'Tüm sektörlerdeki otomasyon, veri, reklam, B2B, PowerApps ve yapay zekâ çalışmalarını kategorili olarak inceleyin.'
              : 'Browse the complete categorized catalog of e-commerce, automation, ads, data/PowerApps, AI, and web systems.'}
          </p>
          <button
            type="button"
            className="btn btn-fill"
            onClick={() => {
              setActiveCat('all')
              setArchiveOpen(true)
            }}
          >
            {t.archiveBtn} ({t.archiveCount}) →
          </button>
        </div>
      </div>

      {/* Expandable Full Systems Archive Modal */}
      {archiveOpen && (
        <div
          className="arch-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.archiveModal.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setArchiveOpen(false)
          }}
        >
          <div className="arch-modal">
            <div className="arch-modal__head">
              <div>
                <span className="eyebrow">{t.archiveCount}</span>
                <h3 className="arch-modal__title">{t.archiveModal.title}</h3>
                <p className="arch-modal__sub">{t.archiveModal.subtitle}</p>
              </div>
              <button
                type="button"
                className="arch-modal__close"
                onClick={() => setArchiveOpen(false)}
                aria-label={t.archiveModal.close}
              >
                ×
              </button>
            </div>

            <div className="arch-modal__tabs">
              {t.archiveModal.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`arch-modal__tab ${activeCat === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveCat(tab.id)}
                >
                  <span>{tab.label}</span>
                  <span className="arch-modal__count">{getCount(tab.id)}</span>
                </button>
              ))}
            </div>

            <div className="arch-modal__body">
              <div className="arch-modal__grid">
                {filteredArchive.map((item, i) => (
                  <div key={`${item.title}-${i}`} className="arch-item">
                    <div className="arch-item__top">
                      <span className="arch-item__idx">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="arch-item__tags">
                        {item.tags.map((tg) => (
                          <span key={tg} className="arch-item__tag">
                            {tg}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h4 className="arch-item__title">{item.title}</h4>
                    <p className="arch-item__desc">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="arch-modal__footnote">
                <strong>{t.archiveModal.footnoteTitle}:</strong>{' '}
                <span>{t.archiveModal.footnoteText}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
