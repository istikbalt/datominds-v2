import './Process.css'

const steps = [
  { n:'01', title:'Discovery call', dur:'30 min', desc:'Free call to understand your business, your goals, and what you actually need — before anything is written down.' },
  { n:'02', title:'Proposal & scope', dur:'1–2 days', desc:'Clear written proposal: timeline, deliverables, pricing. No surprises, no vague estimates, no hidden extras.' },
  { n:'03', title:'Design & build', dur:'1–6 weeks', desc:'We build with regular check-ins. You see progress early and give feedback before anything is final.' },
  { n:'04', title:'Launch & handoff', dur:'Day one', desc:'Full deployment, DNS, and training. Your team can manage it from day one. Ongoing support available.' },
]

export default function Process() {
  return (
    <section className="proc" id="process">
      <div className="wrap">
        <div className="proc__head">
          <span className="eyebrow">How we work</span>
          <h2 className="proc__title">Simple process.<br/>No surprises.</h2>
        </div>

        <div className="proc__steps">
          {steps.map((s, i) => (
            <div key={i} className="proc__step">
              <div className="proc__step-top">
                <span className="proc__step-n">{s.n}</span>
                <span className="proc__step-dur">{s.dur}</span>
              </div>
              <h3 className="proc__step-title">{s.title}</h3>
              <p  className="proc__step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
