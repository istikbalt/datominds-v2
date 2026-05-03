import { useState } from 'react'
import { services } from '../data/services'
import './Services.css'

export default function Services() {
  const [open, setOpen] = useState(null)

  return (
    <section className="svc" id="services">
      <div className="wrap">
        <div className="svc__head">
          <span className="eyebrow">What we do</span>
          <h2 className="svc__title">
            End-to-end technology<br/>
            for growing businesses.
          </h2>
          <p className="svc__desc">
            One team, one contact, no handoffs. We cover the full stack from your first website to complex backend systems.
          </p>
        </div>

        <div className="svc__list">
          {services.map((s, i) => (
            <div
              key={s.code}
              className={`svc__item ${open === i ? 'open' : ''} svc__item--${s.color}`}
            >
              <button className="svc__row" onClick={() => setOpen(open === i ? null : i)}>
                <span className="svc__item-code">{s.code}</span>
                <span className="svc__item-title">{s.title}</span>
                <span className="svc__item-tagline">{s.tagline}</span>
                <span className="svc__item-arrow">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>

              <div className="svc__body">
                <p className="svc__body-desc">{s.desc}</p>
                <ul className="svc__body-items">
                  {s.items.map((item, j) => (
                    <li key={j}>
                      <span className="svc__check">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
                {s.badge && (
                  <a href={s.badgeLink} target="_blank" rel="noopener" className="svc__badge">
                    {s.badge} ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="svc__foot">
          <p>Not sure which service fits?</p>
          <a href="#contact" className="btn btn-outline">
            Talk to us — it's free
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 6.5h9M6.5 2l4.5 4.5L6.5 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
