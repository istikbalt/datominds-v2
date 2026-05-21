import { useState } from 'react'
import { projects } from '../data/projects'
import './Projects.css'

const TABS = ['All', 'AI & SaaS', 'Web Platforms', 'Systems & Desktop', 'Infrastructure']

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All')

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(p => {
        if (activeTab === 'AI & SaaS') {
          return p.category === 'AI & SaaS' || p.category === 'AI & Mobile'
        }
        return p.category === activeTab
      })

  const getCount = (tab) => {
    if (tab === 'All') return projects.length
    if (tab === 'AI & SaaS') {
      return projects.filter(p => p.category === 'AI & SaaS' || p.category === 'AI & Mobile').length
    }
    return projects.filter(p => p.category === tab).length
  }

  return (
    <section className="proj" id="projects">
      <div className="wrap">
        <div className="proj__head">
          <div className="proj__head-meta">
            <span className="eyebrow">Work</span>
            <h2 className="proj__title">Selected projects.</h2>
          </div>

          <div className="proj__filters">
            {TABS.map(tab => {
              const count = getCount(tab)
              const isActive = activeTab === tab
              return (
                <button
                  key={tab}
                  className={`proj__filter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  <span className="proj__filter-label">{tab}</span>
                  <span className="proj__filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="proj__grid">
          {filteredProjects.map((p, i) => (
            <div key={p.id} className="proj__card animate-fade">
              <div className="proj__card-top">
                <span className="proj__card-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="proj__card-cat">{p.category}</span>
              </div>
              <h3 className="proj__card-title">{p.title}</h3>
              <p className="proj__card-desc">{p.desc}</p>
              <div className="proj__card-foot">
                <div className="proj__card-tech">
                  {p.tech.map(t => <span key={t} className="proj__tag">{t}</span>)}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="proj__link">
                    <span>Visit</span>
                    <svg className="proj__link-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6h7M6 2.5l3.5 3.5L6 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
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
