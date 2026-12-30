import { useLanguage } from '../context/LanguageContext'
import { content } from '../data/content'
import './TrustStrip.css'

const brandLogos = [
  { name: 'Tulip Home', src: '/logos/tulip-home.png', showLabel: true },
  { name: 'Tulip Furniture', src: null, monogram: 'TF', showLabel: true },
  { name: 'Sortie Collection', src: null, monogram: 'SC', showLabel: true },
  { name: 'DraperyHouse', src: null, monogram: 'DH', showLabel: true },
  { name: 'Gözbebeğim.com', src: '/logos/gozbebegim.png', showLabel: false },
  { name: 'Diwanet', src: '/logos/diwanet.png', showLabel: false },
  { name: 'Arsiv.ca', src: null, monogram: 'AR', showLabel: true },
]

export default function TrustStrip() {
  const { lang } = useLanguage()
  const t = content[lang].trust

  return (
    <div className="trust">
      <div className="wrap">
        <div className="trust__top">
          <span className="trust__label">{t.brandsLabel}</span>
          <div className="trust__brands">
            {brandLogos.map((b) => (
              <div key={b.name} className="trust__brand">
                {b.src ? (
                  <img
                    src={b.src}
                    alt={b.name}
                    className={`trust__brand-img ${!b.showLabel ? 'trust__brand-img--wide' : ''}`}
                    loading="lazy"
                  />
                ) : (
                  <span className="trust__brand-mono">{b.monogram}</span>
                )}
                {b.showLabel && <span className="trust__brand-name">{b.name}</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="trust__stack">
          <span className="trust__label">{t.label}</span>
          <div className="trust__pills">
            {t.techItems.map((item) => (
              <span key={item} className="trust__pill">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
