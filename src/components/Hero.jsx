import './Hero.css'

const stats = [
  { n: '50+', label: 'Projects delivered' },
  { n: '8+',  label: 'Years in business' },
  { n: '100%', label: 'Ownership at handoff' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__wrap wrap">

        <div className="hero__left">
          <p className="hero__kicker">
            <span className="hero__kicker-dot" />
            Available for new projects
          </p>

          <h1 className="hero__title">
            Smart technology<br/>
            <em>for businesses</em><br/>
            that mean business.
          </h1>

          <p className="hero__sub">
            Datominds builds professional websites, database systems,
            automation tools, and AI-powered solutions for small and growing companies.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-fill">
              Book a free consultation
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M7 2.5l4.5 4.5L7 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#services" className="btn btn-outline">View services</a>
          </div>

          <div className="hero__stats">
            {stats.map((s,i) => (
              <div key={i} className="hero__stat">
                <span className="hero__stat-n">{s.n}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__right">
          <div className="hero__card">
            <div className="hero__card-tag">Services</div>
            {[
              ['01', 'Web Solutions'],
              ['02', 'Database Systems'],
              ['03', 'AI Automation'],
              ['04', 'Hosting & Domains'],
              ['05', 'Technical Consulting'],
            ].map(([n, label]) => (
              <div key={n} className="hero__card-row">
                <span className="hero__card-num">{n}</span>
                <span className="hero__card-label">{label}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6h7M6 2.5l3.5 3.5L6 9.5" stroke="var(--terra)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            ))}
            <a href="#contact" className="hero__card-cta">
              Start a project →
            </a>
          </div>

          <div className="hero__badge">
            <div className="hero__badge-dot" />
            <div>
              <p className="hero__badge-title">Toronto, Ontario</p>
              <p className="hero__badge-sub">Remote worldwide</p>
            </div>
          </div>
        </div>

      </div>

      <div className="hero__rule wrap">
        <hr style={{ border: 'none', borderTop: '1px solid var(--rule)' }} />
      </div>
    </section>
  )
}
