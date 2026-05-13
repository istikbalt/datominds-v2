import './Footer.css'

const year = new Date().getFullYear()

const cols = {
  Services: [
    { label: 'Web Solutions', href: '#services' },
    { label: 'Database Systems', href: '#services' },
    { label: 'AI Automation', href: '#services' },
    { label: 'Hosting & Domains', href: '#infrastructure' },
    { label: 'Consulting', href: '#services' },
  ],
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
  Infrastructure: [
    { label: 'Noradomain.com', href: 'https://noradomain.com', ext: true },
    { label: 'Domain Search', href: '#infrastructure' },
    { label: 'Business Email', href: '#infrastructure' },
    { label: 'Hosting', href: '#infrastructure' },
  ],
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
                <rect x="0" y="0" width="11" height="11" fill="#1C3328"/>
                <rect x="15" y="0" width="11" height="11" fill="#2F5640"/>
                <rect x="0" y="15" width="11" height="11" fill="#2F5640"/>
                <rect x="15" y="15" width="11" height="11" fill="#C4633A"/>
              </svg>
              <span>Datominds</span>
            </div>
            <p className="footer__tagline">
              Business technology solutions<br/>for small and growing companies.
            </p>
            <a href="mailto:info@datominds.com" className="footer__email">info@datominds.com</a>
          </div>

          {Object.entries(cols).map(([title, links]) => (
            <div key={title} className="footer__col">
              <p className="footer__col-title">{title}</p>
              <ul>
                {links.map(l => (
                  <li key={l.label}>
                    <a href={l.href} target={l.ext ? '_blank' : undefined} rel={l.ext ? 'noopener' : undefined} className="footer__link">
                      {l.label}{l.ext ? ' ↗' : ''}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© {year} Datominds. All rights reserved.</span>
          <div className="footer__bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
          <span className="footer__built">Built in Toronto</span>
        </div>
      </div>
    </footer>
  )
}
