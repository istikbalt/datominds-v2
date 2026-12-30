import { useState, useMemo, useRef, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './LiveLab.css'

export default function LiveLab() {
  const { lang } = useLanguage()
  const t = content[lang].lab

  const [activeTab, setActiveTab] = useState('catalog')

  // Tab 1: Catalog & Pricing Engine state
  const [markup, setMarkup] = useState(55)
  const [wholesaleDisc, setWholesaleDisc] = useState(25)
  const [errorsFixed, setErrorsFixed] = useState(false)

  // Tab 2: Ads Analyzer state
  const [channelFilter, setChannelFilter] = useState('ALL')
  const [adsOptimized, setAdsOptimized] = useState(false)

  // Tab 3: Workflow Simulator state
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [runningStep, setRunningStep] = useState(-1)
  const [completedSteps, setCompletedSteps] = useState([])
  const [workflowDone, setWorkflowDone] = useState(false)
  const timersRef = useRef([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  // Reset workflow visual when scenario changes
  const selectScenario = (idx) => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    setScenarioIdx(idx)
    setRunningStep(-1)
    setCompletedSteps([])
    setWorkflowDone(false)
  }

  const runWorkflow = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    const stepsCount = t.workflow.scenarios[scenarioIdx].steps.length
    setCompletedSteps([])
    setWorkflowDone(false)
    setRunningStep(0)

    for (let i = 0; i < stepsCount; i++) {
      const id = setTimeout(() => {
        setCompletedSteps((prev) => [...prev, i])
        if (i + 1 < stepsCount) {
          setRunningStep(i + 1)
        } else {
          setRunningStep(-1)
          setWorkflowDone(true)
        }
      }, (i + 1) * 420)
      timersRef.current.push(id)
    }
  }

  // Catalog calculations
  const catalogData = useMemo(() => {
    const rows = t.catalog.rows.map((r) => {
      const retail = +(r.cost * (1 + markup / 100)).toFixed(2)
      const wholesale = +(retail * (1 - wholesaleDisc / 100)).toFixed(2)
      const netMargin = +(((retail - r.cost) / retail) * 100).toFixed(1)
      const hasOpenError = Boolean(r.issue) && !errorsFixed
      return { ...r, retail, wholesale, netMargin, hasOpenError }
    })
    const openErrors = rows.filter((r) => r.hasOpenError).length
    const readyCount = rows.length - openErrors
    const avgMargin = (
      rows.reduce((sum, r) => sum + r.netMargin, 0) / rows.length
    ).toFixed(1)
    return { rows, openErrors, readyCount, avgMargin }
  }, [t.catalog.rows, markup, wholesaleDisc, errorsFixed])

  // Ads calculations
  const adsData = useMemo(() => {
    const filtered =
      channelFilter === 'ALL'
        ? t.ads.campaigns
        : t.ads.campaigns.filter((c) => c.channel === channelFilter)

    const mapped = filtered.map((c) => {
      const spend = adsOptimized ? c.optSpend : c.spend
      const roas = adsOptimized ? c.optRoas : c.roas
      const revenue = Math.round(spend * roas)
      const conversions = Math.round(revenue / 68)
      return { ...c, spend, roas, revenue, conversions }
    })

    const totalSpend = mapped.reduce((s, c) => s + c.spend, 0)
    const totalRevenue = mapped.reduce((s, c) => s + c.revenue, 0)
    const blendedRoas = totalSpend > 0 ? (totalRevenue / totalSpend).toFixed(2) : '0.00'
    const saved = adsOptimized ? 1050 : 0
    return { mapped, totalSpend, totalRevenue, blendedRoas, saved }
  }, [t.ads.campaigns, channelFilter, adsOptimized])

  const currentScenario = t.workflow.scenarios[scenarioIdx]

  return (
    <section className="lab bg-blueprint" id="live-lab">
      <div className="wrap">
        <div className="lab__head">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="lab__title">{t.title}</h2>
          <p className="lab__desc">{t.desc}</p>
        </div>

        <div className="lab__shell">
          {/* Top console tab bar */}
          <div className="lab__bar">
            <div className="lab__tabs" role="tablist">
              {t.tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`lab__tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className="lab__tab-num">{tab.badge}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
            <div className="lab__status">
              <span className="lab__status-dot" />
              <span>LIVE INTERACTIVE</span>
            </div>
          </div>

          {/* TAB 1: CATALOG & MARKETPLACE ENGINE */}
          {activeTab === 'catalog' && (
            <div className="lab__body">
              <div className="lab__toolbar">
                <p className="lab__sub">{t.catalog.subtitle}</p>
                <div className="lab__controls">
                  <label className="lab__slider">
                    <span>
                      {t.catalog.retailLabel}: <strong>+{markup}%</strong>
                    </span>
                    <input
                      type="range"
                      min="25"
                      max="90"
                      value={markup}
                      onChange={(e) => setMarkup(Number(e.target.value))}
                    />
                  </label>
                  <label className="lab__slider">
                    <span>
                      {t.catalog.wholesaleLabel}: <strong>-{wholesaleDisc}%</strong>
                    </span>
                    <input
                      type="range"
                      min="10"
                      max="40"
                      value={wholesaleDisc}
                      onChange={(e) => setWholesaleDisc(Number(e.target.value))}
                    />
                  </label>
                  <button
                    type="button"
                    className={`btn btn-sm ${errorsFixed ? 'btn-outline' : 'btn-terra'}`}
                    onClick={() => setErrorsFixed(!errorsFixed)}
                  >
                    {errorsFixed ? t.catalog.resetBtn : t.catalog.fixBtn}
                  </button>
                </div>
              </div>

              <div className="lab__kpis">
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.catalog.kpiSkus}</span>
                  <span className="lab__kpi-val">{catalogData.rows.length}</span>
                </div>
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.catalog.kpiErrors}</span>
                  <span
                    className={`lab__kpi-val ${
                      catalogData.openErrors > 0 ? 'lab__kpi-val--warn' : 'lab__kpi-val--ok'
                    }`}
                  >
                    {catalogData.openErrors}
                  </span>
                </div>
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.catalog.kpiMargin}</span>
                  <span className="lab__kpi-val">{catalogData.avgMargin}%</span>
                </div>
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.catalog.kpiReady}</span>
                  <span className="lab__kpi-val lab__kpi-val--ok">
                    {catalogData.readyCount}/{catalogData.rows.length}
                  </span>
                </div>
              </div>

              <div className="lab__table-wrap">
                <table className="lab__table">
                  <thead>
                    <tr>
                      {t.catalog.cols.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {catalogData.rows.map((r) => (
                      <tr key={r.sku}>
                        <td className="lab__mono">{r.sku}</td>
                        <td className="lab__strong">{r.name}</td>
                        <td className="lab__mono">${r.cost.toFixed(2)}</td>
                        <td className="lab__mono lab__strong">${r.retail.toFixed(2)}</td>
                        <td className="lab__mono">${r.wholesale.toFixed(2)}</td>
                        <td className="lab__mono">{r.stock}</td>
                        <td>
                          {r.hasOpenError ? (
                            <span className="lab__badge lab__badge--warn">{r.issue}</span>
                          ) : r.issue ? (
                            <span className="lab__badge lab__badge--fixed">
                              ✓ {t.catalog.statusFixed}
                            </span>
                          ) : (
                            <span className="lab__badge lab__badge--ok">
                              ✓ {t.catalog.statusOk}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: ADS & BUDGET ANALYZER */}
          {activeTab === 'ads' && (
            <div className="lab__body">
              <div className="lab__toolbar">
                <p className="lab__sub">{t.ads.subtitle}</p>
                <div className="lab__controls">
                  <div className="lab__seg">
                    {['ALL', 'Google Ads', 'Meta Ads'].map((ch) => (
                      <button
                        key={ch}
                        type="button"
                        className={`lab__seg-btn ${channelFilter === ch ? 'active' : ''}`}
                        onClick={() => setChannelFilter(ch)}
                      >
                        {ch === 'ALL' ? t.ads.filterAll : ch}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={`btn btn-sm ${adsOptimized ? 'btn-outline' : 'btn-fill'}`}
                    onClick={() => setAdsOptimized(!adsOptimized)}
                  >
                    {adsOptimized ? t.ads.resetBtn : t.ads.optimizeBtn}
                  </button>
                </div>
              </div>

              <div className="lab__kpis">
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.ads.kpiSpend}</span>
                  <span className="lab__kpi-val">
                    ${adsData.totalSpend.toLocaleString()}
                  </span>
                </div>
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.ads.kpiRevenue}</span>
                  <span className="lab__kpi-val lab__kpi-val--ok">
                    ${adsData.totalRevenue.toLocaleString()}
                  </span>
                </div>
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.ads.kpiRoas}</span>
                  <span className="lab__kpi-val">{adsData.blendedRoas}x</span>
                </div>
                <div className="lab__kpi">
                  <span className="lab__kpi-label">{t.ads.kpiSaved}</span>
                  <span className="lab__kpi-val lab__kpi-val--ok">
                    ${adsData.saved.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className={`lab__callout ${adsOptimized ? 'lab__callout--ok' : ''}`}>
                {adsOptimized ? t.ads.noteOptimized : t.ads.noteDefault}
              </div>

              <div className="lab__table-wrap">
                <table className="lab__table">
                  <thead>
                    <tr>
                      {t.ads.cols.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {adsData.mapped.map((c) => (
                      <tr key={c.name}>
                        <td className="lab__strong">{c.name}</td>
                        <td>
                          <span className="lab__chip">{c.channel}</span>
                        </td>
                        <td className="lab__mono">${c.spend.toLocaleString()}</td>
                        <td className="lab__mono">{c.conversions}</td>
                        <td className="lab__mono lab__strong">
                          <span
                            className={`lab__badge ${
                              c.roas >= 3.5
                                ? 'lab__badge--ok'
                                : c.roas >= 2.5
                                  ? 'lab__badge--fixed'
                                  : 'lab__badge--warn'
                            }`}
                          >
                            {c.roas.toFixed(1)}x
                          </span>
                        </td>
                        <td className="lab__muted">{c.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: AI & WORKFLOW SIMULATOR */}
          {activeTab === 'workflow' && (
            <div className="lab__body">
              <div className="lab__toolbar">
                <p className="lab__sub">{t.workflow.subtitle}</p>
                <div className="lab__controls">
                  <button
                    type="button"
                    className="btn btn-sm btn-fill"
                    onClick={runWorkflow}
                    disabled={runningStep !== -1}
                  >
                    {runningStep !== -1 ? t.workflow.runningBtn : `▶ ${t.workflow.runBtn}`}
                  </button>
                </div>
              </div>

              <div className="lab__scenarios">
                {t.workflow.scenarios.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    className={`lab__scenario ${scenarioIdx === idx ? 'active' : ''}`}
                    onClick={() => selectScenario(idx)}
                  >
                    <span className="lab__scenario-num">0{idx + 1}</span>
                    <span>{sc.title}</span>
                  </button>
                ))}
              </div>

              <div className="lab__pipeline">
                {currentScenario.steps.map((st, idx) => {
                  const isDone = completedSteps.includes(idx)
                  const isActive = runningStep === idx
                  return (
                    <div
                      key={st.name}
                      className={`lab__node ${isDone ? 'done' : ''} ${isActive ? 'active' : ''}`}
                    >
                      <div className="lab__node-top">
                        <span className="lab__node-step">
                          {isDone ? '✓' : `0${idx + 1}`}
                        </span>
                        <span className="lab__node-ms">{st.ms}</span>
                      </div>
                      <h4 className="lab__node-title">{st.name}</h4>
                      <p className="lab__node-detail">{st.detail}</p>
                    </div>
                  )
                })}
              </div>

              <div className={`lab__output ${workflowDone ? 'ready' : ''}`}>
                <span className="lab__output-label">{t.workflow.outputLabel}</span>
                <p className="lab__output-text">
                  {workflowDone
                    ? currentScenario.output
                    : lang === 'tr'
                      ? 'Yukarıdan "İş Akışını Çalıştır" düğmesine tıklayarak otomasyon adımlarını canlı izleyebilirsiniz.'
                      : 'Click "Run Workflow" above to execute and inspect each automation step live.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
