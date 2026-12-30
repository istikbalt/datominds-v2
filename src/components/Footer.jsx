import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './Footer.css'

const year = new Date().getFullYear()

export default function Footer() {
  const { lang, setLang } = useLanguage()
  const t = content[lang].footer
  const nav = content[lang].nav
  const services = content[lang].services.items

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
                <rect x="0" y="0" width="11" height="11" rx="1.5" fill="#1C3328" />
                <rect x="15" y="0" width="11" height="11" rx="1.5" fill="#2F5640" />
                <rect x="0" y="15" width="11" height="11" rx="1.5" fill="#2F5640" />
                <rect x="15" y="15" width="11" height="11" rx="1.5" fill="#C4633A" />
              </svg>
              <span>Datominds</span>
            </a>
            <p className="footer__sig">{t.signature}</p>
            <p className="footer__tagline">{t.tagline}</p>
            <a href="mailto:info@datominds.com" className="footer__email">
              info@datominds.com
            </a>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">{t.colServices}</p>
            <ul>
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#service-${s.id}`} className="footer__link">
                    {s.short}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">{t.colNav}</p>
            <ul>
              <li><a href="#services" className="footer__link">{nav.services}</a></li>
              <li><a href="#live-lab" className="footer__link">{nav.lab}</a></li>
              <li><a href="#projects" className="footer__link">{nav.work}</a></li>
              <li><a href="#process" className="footer__link">{nav.process}</a></li>
              <li><a href="#about" className="footer__link">{nav.about}</a></li>
              <li><a href="#contact" className="footer__link">{nav.cta}</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__col-title">{t.colInfra}</p>
            <ul>
              <li>
                <a href="https://www.linkedin.com/in/istikbalturut" target="_blank" rel="noopener noreferrer" className="footer__link">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="mailto:info@datominds.com" className="footer__link">
                  info@datominds.com
                </a>
              </li>
              <li>
                <a href="/brosur.pdf" target="_blank" rel="noopener noreferrer" className="footer__link">
                  {lang === 'tr' ? 'PDF Broşür (TR/EN) ↗' : 'PDF Brochure (EN/TR) ↗'}
                </a>
              </li>
              <li>
                <a href="#contact" className="footer__link">
                  {nav.cta} →
                </a>
              </li>
            </ul>

            <div className="footer__lang">
              <button
                type="button"
                className={lang === 'tr' ? 'active' : ''}
                onClick={() => setLang('tr')}
              >
                Türkçe
              </button>
              <span>·</span>
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
              >
                English
              </button>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} Datominds · İstikbal Türüt. {t.rights}</span>
          <span className="footer__built">{t.built}</span>
        </div>
      </div>
    </footer>
  )
}
