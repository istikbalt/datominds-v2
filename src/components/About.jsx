import './About.css'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about__grid">

          <div className="about__left">
            <span className="eyebrow">About</span>
            <h2 className="about__title">
              Technology partner<br/>
              <em>built for the long run.</em>
            </h2>
            <p className="about__body">
              Datominds was built on a simple idea: small and growing companies deserve the same quality of technology that enterprise teams take for granted — without the enterprise price tag or the layers of middlemen.
            </p>
            <p className="about__body">
              We're a focused, technical team. When you hire Datominds, you work directly with the people who build your system. No account managers, no outsourcing, no hand-waving.
            </p>

            <div className="about__values">
              {[
                ['Clarity', 'We explain what we build and why. No jargon, no black boxes.'],
                ['Ownership', 'Your code, your domain, your data. All yours from day one.'],
                ['Precision', 'Small details matter. We build systems that work exactly as agreed.'],
              ].map(([t, d]) => (
                <div key={t} className="about__value">
                  <span className="about__value-t">{t}</span>
                  <span className="about__value-d">{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about__right">
            <div className="about__terminal">
              <div className="about__terminal-bar">
                <span className="about__terminal-dot r" />
                <span className="about__terminal-dot y" />
                <span className="about__terminal-dot g" />
                <span className="about__terminal-path">terminal — datominds</span>
              </div>
              <div className="about__terminal-body">
                <Line cmd="whoami" out="datominds — technology partner" />
                <Line cmd="cat mission.txt" out="Smart tech for growing businesses." />
                <Line cmd="ls services/" multiOut={['web-solutions/','database-systems/','ai-automation/','hosting-domains/','consulting/']} />
                <Line cmd="uptime" out="8+ years, still shipping." />
                <Line cmd="ping info@datominds.com" out="PONG — we respond within 24h." green />
                <p className="tl-cursor">█</p>
              </div>
            </div>

            <a href="https://noradomain.com" target="_blank" rel="noopener" className="about__nora">
              <div>
                <p className="about__nora-label">Infrastructure partner</p>
                <p className="about__nora-name">Noradomain.com</p>
              </div>
              <span className="about__nora-arrow">↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

function Line({ cmd, out, multiOut, green }) {
  return (
    <div className="tl-block">
      <p className="tl-cmd"><span className="tl-prompt">$</span> {cmd}</p>
      {multiOut
        ? multiOut.map((o,i) => <p key={i} className="tl-out">{o}</p>)
        : <p className={`tl-out ${green ? 'tl-green' : ''}`}>{out}</p>
      }
    </div>
  )
}
