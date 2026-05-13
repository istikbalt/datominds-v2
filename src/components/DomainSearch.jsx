import { useState } from 'react'
import './DomainSearch.css'

const TLDS = ['.com', '.ca', '.net', '.org', '.io', '.co', '.app', '.dev']

const mockSearch = async (name) => {
  await new Promise(r => setTimeout(r, 1100))
  return TLDS.map(tld => ({
    domain: `${name}${tld}`,
    tld,
    available: Math.random() > 0.38,
    price: { '.com': '14.99', '.ca': '16.99', '.io': '49.99', '.app': '19.99', '.dev': '17.99', '.net': '13.99', '.org': '12.99', '.co': '29.99' }[tld] || '12.99',
    popular: ['.com', '.ca'].includes(tld),
  }))
}

export default function DomainSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [cart, setCart] = useState([])

  const search = async (e) => {
    e.preventDefault()
    const name = query.trim().toLowerCase().replace(/[^a-z0-9-]/g, '')
    if (!name) return
    setLoading(true); setSearched(false); setResults([])
    const res = await mockSearch(name)
    setResults(res); setLoading(false); setSearched(true)
  }

  const toggle = (d) => setCart(p => p.includes(d) ? p.filter(x => x !== d) : [...p, d])
  const clean = query.trim().toLowerCase().replace(/[^a-z0-9-]/g, '')
  const avail = results.filter(r => r.available).length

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
          <button type="submit" className="dom__btn btn btn-fill" disabled={loading || !query.trim()}>
            {loading
              ? <span className="dom__spinner" />
              : <>Search domains <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M6.5 2l4.5 4.5L6.5 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></>
            }
          </button>
        </form>

        {loading && (
          <div className="dom__loading">
            <div className="dom__loading-bar"><div className="dom__loading-fill" /></div>
            <span>Checking availability…</span>
          </div>
        )}

        {searched && !loading && (
          <div className="dom__results">
            <div className="dom__results-header">
              <span><strong>{avail}</strong> available for <em>{clean}</em></span>
              {cart.length > 0 && (
                <a href={`https://noradomain.com/domain-registration/index.php?domain=${cart[0]}`} target="_blank" rel="noopener" className="dom__proceed btn btn-terra">
                  Continue with {cart.length} domain{cart.length > 1 ? 's' : ''} →
                </a>
              )}
            </div>
            <div className="dom__grid">
              {results.map(r => (
                <div key={r.domain} className={`dom__row ${r.available ? '' : 'dom__row--taken'} ${cart.includes(r.domain) ? 'dom__row--selected' : ''}`}>
                  <span className="dom__row-name">
                    {clean}<span className="dom__row-tld">{r.tld}</span>
                    {r.popular && r.available && <span className="dom__row-pop">Popular</span>}
                  </span>
                  <span className={`dom__row-status ${r.available ? 'avail' : 'taken'}`}>
                    {r.available ? '✓ Available' : '✕ Taken'}
                  </span>
                  {r.available ? (
                    <div className="dom__row-right">
                      <span className="dom__row-price">${r.price}<small>/yr</small></span>
                      <button
                        className={`dom__add ${cart.includes(r.domain) ? 'added' : ''}`}
                        onClick={() => toggle(r.domain)}
                      >
                        {cart.includes(r.domain) ? 'Added ✓' : 'Add'}
                      </button>
                    </div>
                  ) : (
                    <span className="dom__row-na" />
                  )}
                </div>
              ))}
            </div>
            <p className="dom__note">
              Prices in CAD, billed annually via <a href="https://noradomain.com" target="_blank" rel="noopener">noradomain.com</a>
            </p>
          </div>
        )}

        {!searched && !loading && (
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
        )}
      </div>
    </section>
  )
}
