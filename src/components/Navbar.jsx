import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './Navbar.css'

export default function Navbar() {
  const { lang, setLang } = useLanguage()
  const t = content[lang].nav
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t.services, href: '#services' },
    { label: t.lab, href: '#live-lab' },
    { label: t.work, href: '#projects' },
    { label: t.process, href: '#process' },
    { label: t.about, href: '#about' },
  ]

  return (
    <nav className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="nav__inner wrap">
        <a href="#" className="nav__logo" aria-label="Datominds Home">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <rect x="0" y="0" width="11" height="11" rx="1.5" fill="#1C3328" />
            <rect x="15" y="0" width="11" height="11" rx="1.5" fill="#2F5640" />
            <rect x="0" y="15" width="11" height="11" rx="1.5" fill="#2F5640" />
            <rect x="15" y="15" width="11" height="11" rx="1.5" fill="#C4633A" />
          </svg>
          <span>Datominds</span>
        </a>

        <ul className="nav__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav__link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <div className="lang-switch" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-switch__btn ${lang === 'tr' ? 'active' : ''}`}
              onClick={() => setLang('tr')}
            >
              TR
            </button>
            <button
              type="button"
              className={`lang-switch__btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>

          <a href="#contact" className="nav__cta btn btn-fill btn-sm">
            {t.cta}
          </a>

          <button
            type="button"
            className={`nav__burger ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`nav__drawer ${open ? 'open' : ''}`}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="nav__drawer-link"
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn btn-fill nav__drawer-cta"
          onClick={() => setOpen(false)}
        >
          {t.cta}
        </a>
      </div>
    </nav>
  )
}
