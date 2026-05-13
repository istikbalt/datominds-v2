import { useState, useEffect } from 'react'
import './Navbar.css'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="nav__inner wrap">
        <a href="#" className="nav__logo">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <rect x="0" y="0" width="11" height="11" fill="#1C3328"/>
            <rect x="15" y="0" width="11" height="11" fill="#2F5640"/>
            <rect x="0" y="15" width="11" height="11" fill="#2F5640"/>
            <rect x="15" y="15" width="11" height="11" fill="#C4633A"/>
          </svg>
          <span>Datominds</span>
        </a>

        <ul className="nav__links">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} className="nav__link">{l.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav__cta btn btn-fill">Start a project</a>

        <button className={`nav__burger ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="menu">
          <span/><span/><span/>
        </button>
      </div>

      <div className={`nav__drawer ${open ? 'open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} className="nav__drawer-link" onClick={() => setOpen(false)}>{l.label}</a>
        ))}
        <a href="#contact" className="btn btn-fill nav__drawer-cta" onClick={() => setOpen(false)}>Start a project</a>
      </div>
    </nav>
  )
}
