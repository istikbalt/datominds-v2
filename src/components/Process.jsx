import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './Process.css'

export default function Process() {
  const { lang } = useLanguage()
  const t = content[lang].process

  return (
    <section className="proc" id="process">
      <div className="wrap">
        <div className="proc__top">
          <div className="proc__head">
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="proc__title">{t.title}</h2>
          </div>
          <div className="proc__note">
            <p className="proc__lead">{t.lead}</p>
            <p className="proc__promise">{t.promise}</p>
          </div>
        </div>

        <div className="proc__steps">
          {t.steps.map((s) => (
            <div key={s.n} className="proc__step">
              <div className="proc__step-top">
                <span className="proc__step-n">{s.n}</span>
                <span className="proc__step-dur">{s.dur}</span>
              </div>
              <h3 className="proc__step-title">{s.title}</h3>
              <p className="proc__step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
