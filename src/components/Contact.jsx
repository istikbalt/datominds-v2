import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import { trackLeadSubmission } from '../utils/analytics'
import './Contact.css'

export default function Contact({ selectedServices, setSelectedServices }) {
  const { lang } = useLanguage()
  const t = content[lang].contact
  const coreServices = content[lang].services.items

  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const toggleItem = (label) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          selectedServices,
          service: selectedServices.join(', '),
          lang,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        trackLeadSubmission({ lang, servicesCount: selectedServices.length })
        setSent(true)
      } else {
        setError(t.form.errorGeneric)
      }
    } catch {
      setError(t.form.errorGeneric)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setForm({ name: '', email: '', company: '', message: '' })
    setSelectedServices([])
    setSent(false)
    setError('')
  }

  return (
    <section className="contact bg-blueprint" id="contact">
      <div className="wrap">
        <div className="contact__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="contact__title">
            {t.titleStart}
            <em>{t.titleEm}</em>
          </h2>
          <p className="contact__desc">{t.desc}</p>
        </div>

        <div className="contact__grid">
          {/* Left: Interactive Scope Picker + Direct Info */}
          <div className="contact__scope">
            <div className="contact__scope-card">
              <p className="contact__scope-label">{t.step1Label}</p>

              <div className="contact__chips">
                {coreServices.map((s) => {
                  const active = selectedServices.includes(s.title)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`contact__chip ${active ? 'active' : ''}`}
                      onClick={() => toggleItem(s.title)}
                    >
                      <span className="contact__chip-check">{active ? '✓' : '+'}</span>
                      <span>{s.short}</span>
                    </button>
                  )
                })}
              </div>

              <p className="contact__sub-label">{t.quickNeedsLabel}</p>
              <div className="contact__chips contact__chips--sm">
                {t.quickNeeds.map((item) => {
                  const active = selectedServices.includes(item)
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`contact__chip contact__chip--sm ${active ? 'active' : ''}`}
                      onClick={() => toggleItem(item)}
                    >
                      <span className="contact__chip-check">{active ? '✓' : '+'}</span>
                      <span>{item}</span>
                    </button>
                  )
                })}
              </div>

              <div className="contact__summary">
                <div className="contact__summary-top">
                  <span>{t.summaryTitle}</span>
                  <span className="contact__summary-count">{selectedServices.length}</span>
                </div>
                {selectedServices.length === 0 ? (
                  <p className="contact__summary-empty">{t.summaryEmpty}</p>
                ) : (
                  <div className="contact__summary-list">
                    {selectedServices.map((item) => (
                      <span key={item} className="contact__summary-pill">
                        {item}
                        <button
                          type="button"
                          onClick={() => toggleItem(item)}
                          aria-label={`Remove ${item}`}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <p className="contact__summary-promise">✓ {t.summaryPromise}</p>
              </div>
            </div>

            <div className="contact__direct">
              <a href="mailto:info@datominds.com" className="contact__direct-row">
                <span className="contact__direct-k">{t.directEmailLabel}</span>
                <span className="contact__direct-v">info@datominds.com</span>
              </a>
              <div className="contact__direct-row">
                <span className="contact__direct-k">{t.directLocLabel}</span>
                <span className="contact__direct-v">{t.directLocVal}</span>
              </div>
              <div className="contact__direct-row">
                <span className="contact__direct-k">{t.directRespLabel}</span>
                <span className="contact__direct-v">{t.directRespVal}</span>
              </div>
            </div>
          </div>

          {/* Right: Clean Form */}
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <div className="contact__success-mark">✓</div>
                <h3>{t.form.successTitle}</h3>
                <p>{t.form.successDesc}</p>
                <button type="button" className="btn btn-outline btn-sm" onClick={resetForm}>
                  {t.form.anotherBtn}
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={submit}>
                <div className="contact__row">
                  <div className="contact__field">
                    <label htmlFor="c-name">{t.form.nameLabel}</label>
                    <input
                      id="c-name"
                      type="text"
                      name="name"
                      placeholder={t.form.namePh}
                      value={form.name}
                      onChange={update}
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="c-email">{t.form.emailLabel}</label>
                    <input
                      id="c-email"
                      type="email"
                      name="email"
                      placeholder={t.form.emailPh}
                      value={form.email}
                      onChange={update}
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="c-company">{t.form.companyLabel}</label>
                  <input
                    id="c-company"
                    type="text"
                    name="company"
                    placeholder={t.form.companyPh}
                    value={form.company}
                    onChange={update}
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="c-message">{t.form.messageLabel}</label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={5}
                    placeholder={t.form.messagePh}
                    value={form.message}
                    onChange={update}
                    required
                  />
                </div>

                {error && <p className="contact__error">{error}</p>}

                <button
                  type="submit"
                  className="btn btn-fill contact__submit"
                  disabled={loading}
                >
                  {loading ? t.form.sending : `${t.form.submit} →`}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
