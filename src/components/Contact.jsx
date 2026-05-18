import { useState } from 'react'
import './Contact.css'

const serviceOptions = ['Web Solutions','Database Systems','AI Automation','Hosting & Domains','Technical Consulting','Not sure yet']

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', service:'', message:'' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('https://formsubmit.co/ajax/9615715113a57b7384bd7f4bbd1b86ac', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: form.service,
          message: form.message,
          _subject: `New inquiry from ${form.name} — Datominds`,
        })
      })
      const data = await res.json()
      if (data.success === 'true' || data.success === true) {
        setSent(true)
      } else {
        alert('Something went wrong. Please try again.')
      }
    } catch (err) {
      alert('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact__grid">

          <div className="contact__left">
            <span className="eyebrow">Contact</span>
            <h2 className="contact__title">
              Let's build<br/>
              <em>something real.</em>
            </h2>
            <p className="contact__desc">
              Tell us what you're working on. We'll respond within one business day with honest thoughts — no pitch, no pressure.
            </p>

            <div className="contact__info">
              <a href="mailto:info@datominds.com" className="contact__info-row">
                <span className="contact__info-label">Email</span>
                <span className="contact__info-val">info@datominds.com</span>
              </a>
              <div className="contact__info-row">
                <span className="contact__info-label">Location</span>
                <span className="contact__info-val">Toronto, ON — Remote worldwide</span>
              </div>
              <div className="contact__info-row">
                <span className="contact__info-label">Response</span>
                <span className="contact__info-val">Within 24 hours</span>
              </div>
            </div>
          </div>

          <div className="contact__right">
            {sent ? (
              <div className="contact__success">
                <div className="contact__success-mark">✓</div>
                <h3>Message received.</h3>
                <p>We'll be in touch within one business day.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={submit}>
                <div className="contact__row">
                  <div className="contact__field">
                    <label>Your name</label>
                    <input type="text" name="name" placeholder="Jane Smith" value={form.name} onChange={update} required />
                  </div>
                  <div className="contact__field">
                    <label>Email</label>
                    <input type="email" name="email" placeholder="jane@company.com" value={form.email} onChange={update} required />
                  </div>
                </div>

                <div className="contact__field">
                  <label>What are you looking for?</label>
                  <select name="service" value={form.service} onChange={update} required>
                    <option value="">Select a service…</option>
                    {serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                <div className="contact__field">
                  <label>Tell us about your project</label>
                  <textarea name="message" rows={5} placeholder="What are you building? What problem are you trying to solve?" value={form.message} onChange={update} required />
                </div>

                <button type="submit" className="contact__submit btn btn-fill" disabled={loading}>
                  {loading
                    ? <span className="contact__spinner" />
                    : <>Send message <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M6.5 2l4.5 4.5L6.5 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></>
                  }
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}