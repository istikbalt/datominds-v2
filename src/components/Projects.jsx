import { projects } from '../data/projects'
import './Projects.css'

export default function Projects() {
  return (
    <section className="proj" id="projects">
      <div className="wrap">
        <div className="proj__head">
          <span className="eyebrow">Work</span>
          <h2 className="proj__title">Selected projects.</h2>
        </div>

        <div className="proj__grid">
          {projects.map((p, i) => (
            <div key={p.id} className="proj__card">
              <div className="proj__card-top">
                <span className="proj__card-num">{String(i+1).padStart(2,'0')}</span>
                <span className="proj__card-cat">{p.category}</span>
              </div>
              <h3 className="proj__card-title">{p.title}</h3>
              <p className="proj__card-desc">{p.desc}</p>
              <div className="proj__card-foot">
                <div className="proj__card-tech">
                  {p.tech.map(t => <span key={t} className="proj__tag">{t}</span>)}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener" className="proj__link">
                    Visit ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
