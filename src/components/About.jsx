import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './About.css'

export default function About() {
  const { lang } = useLanguage()
  const t = content[lang].about

  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about__grid">
          <div className="about__left">
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="about__title">
              {t.titleStart}
              <em>{t.titleEm}</em>
            </h2>

            <div className="about__sig">
              <p className="about__name">{t.name}</p>
              <p className="about__role">{t.role}</p>
              <p className="about__role-sub">{t.roleEn}</p>
            </div>

            <p className="about__body">{t.bio1}</p>
            <p className="about__body">{t.bio2}</p>

            <div className="about__pillars">
              {t.pillars.map((p) => (
                <div key={p.title} className="about__pillar">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="about__right">
            <div className="about__spec">
              <div className="about__spec-head">
                <span className="about__spec-title">{t.specTitle}</span>
                <span className="about__spec-code">SPEC · 2026</span>
              </div>
              <dl className="about__spec-list">
                {t.specs.map((row) => (
                  <div key={row.k} className="about__spec-row">
                    <dt>{row.k}</dt>
                    <dd>{row.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <a href="#contact" className="about__cta-card">
              <div>
                <span className="about__cta-label">
                  {lang === 'tr' ? 'Doğrudan İletişim · 24 Saat İçinde Yanıt' : 'Direct Contact · Reply Within 24h'}
                </span>
                <p className="about__cta-name">info@datominds.com</p>
              </div>
              <span className="about__cta-arrow" aria-hidden="true">→</span>
            </a>

            <div className="about__schools" aria-label="Academic institutions">
              <img src="/logos/schools/humber.png" alt="Humber Polytechnic" loading="lazy" />
              <img src="/logos/schools/george-brown.png" alt="George Brown College" className="about__school-badge" loading="lazy" />
              <img src="/logos/schools/seneca.png" alt="Seneca Polytechnic" loading="lazy" />
              <img src="/logos/schools/canadian-business-college.png" alt="Canadian Business College" loading="lazy" />
              <img src="/logos/schools/bogazici.png" alt="Boğaziçi University" className="about__school-seal" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
