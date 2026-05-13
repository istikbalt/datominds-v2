import { useState } from 'react'
import './DomainSearch.css'

export default function DomainSearch() {
  const [query, setQuery] = useState('')

  const search = (e) => {
    e.preventDefault()
    let name = query.trim().toLowerCase().replace(/[^a-z0-9-.]/g, '')
    if (!name) return
    
    // Eğer kullanıcı .com vs girmediyse, varsayılan olarak .com ekle
    if (!name.includes('.')) {
      name += '.com'
    }

    // Direkt olarak Noradomain mağaza arama sayfasına yönlendir
    window.open(`https://noradomain.com/domain-registration/index.php?domain=${name}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="dom" id="domains">
      <div className="wrap">
        <div className="dom__head">
          <span className="eyebrow">Hosting & Domains</span>
          <h2 className="dom__title">Find your domain name.</h2>
          <p className="dom__desc">
            Search, register, and launch. We configure DNS, hosting, and business email —
            all through our <a href="https://noradomain.com" target="_blank" rel="noopener" className="dom__noralink">Noradomain</a> infrastructure.
          </p>
        </div>

        <form className="dom__form" onSubmit={search}>
          <div className="dom__input-wrap">
            <input
              type="text"
              className="dom__input"
              placeholder="yourbusiness"
              value={query}
              onChange={e => setQuery(e.target.value)}
              spellCheck={false}
              autoComplete="off"
            />
            <span className="dom__input-tld">.com</span>
          </div>
          <button type="submit" className="dom__btn btn btn-fill" disabled={!query.trim()}>
            Search domains <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M6.5 2l4.5 4.5L6.5 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </form>

        <div className="dom__features">
          {[
            ['Privacy included', 'WHOIS privacy on all domains. Your info stays protected.'],
            ['Business email', 'Professional you@yourbrand.com configured and ready.'],
            ['Fast setup', 'DNS, hosting, and SSL. Live in hours, not days.'],
            ['Auto-renewal', 'Never lose your domain. Advance notifications included.'],
          ].map(([t, d]) => (
            <div key={t} className="dom__feat">
              <span className="dom__feat-bar" />
              <h4 className="dom__feat-title">{t}</h4>
              <p className="dom__feat-desc">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
