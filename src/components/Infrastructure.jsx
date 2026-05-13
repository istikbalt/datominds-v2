import './Infrastructure.css'

export default function Infrastructure() {
  return (
    <section className="infra" id="infrastructure">
      <div className="wrap">
        <div className="infra__container">
          <div className="infra__content">
            <span className="eyebrow">Hosting & Infrastructure</span>
            <h2 className="infra__title">Enterprise-Grade Infrastructure.</h2>
            <p className="infra__desc">
              We don't just build software. All our client projects are securely deployed, hosted, and managed on our dedicated sister platform, <strong>Noradomain</strong>.
            </p>
            <div className="infra__features">
              {[
                ['Domain Registration', 'Secure your brand with WHOIS privacy.'],
                ['Business Email', 'Professional you@yourbrand.com.'],
                ['High-Speed Hosting', '99.9% uptime for web apps and databases.'],
              ].map(([title, desc]) => (
                <div key={title} className="infra__feat">
                  <div className="infra__feat-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div>
                    <h4 className="infra__feat-title">{title}</h4>
                    <p className="infra__feat-desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="infra__cta-wrap">
              <a href="https://noradomain.com" target="_blank" rel="noopener" className="btn btn-fill infra__btn">
                Visit Noradomain <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <span className="infra__cta-note">Opens in a new tab</span>
            </div>
          </div>
          
          <div className="infra__visual">
            <div className="infra__visual-card">
              <div className="infra__visual-head">
                <span className="dot r"></span><span className="dot y"></span><span className="dot g"></span>
                <span className="infra__visual-url">noradomain.com</span>
              </div>
              <div className="infra__visual-body">
                <div className="infra__server-stack">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="infra__server">
                      <div className="infra__server-lights">
                        <span className="light blink"></span>
                        <span className="light"></span>
                      </div>
                      <div className="infra__server-lines">
                        <span></span><span></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
