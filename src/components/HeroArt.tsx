import { ShieldIcon, SparkIcon, TruckIcon } from './Icons'

export default function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <svg viewBox="0 0 560 420" className="hero-art__svg">
        <circle cx="300" cy="210" r="192" fill="#ffffff" opacity="0.05" />
        <circle cx="468" cy="88" r="72" fill="#f5a623" opacity="0.15" />
        <circle cx="76" cy="76" r="10" fill="#ffffff" opacity="0.25" />
        <circle cx="150" cy="42" r="5" fill="#f5a623" opacity="0.7" />

        <path
          d="M52 360c54-50 96-10 148-42s58-104 110-110 70 54 124 18 58-60 92-86"
          stroke="#f5a623"
          strokeWidth="3"
          strokeDasharray="2 13"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
        <circle cx="52" cy="360" r="10" fill="#f5a623" />
        <circle cx="52" cy="360" r="4" fill="#0d4f4a" />
        <circle cx="526" cy="140" r="10" fill="#ffffff" />
        <circle cx="526" cy="140" r="4" fill="#0d6e63" />

        <g transform="translate(404 70)">
          <rect x="12" y="58" width="76" height="66" rx="10" fill="#f5a623" />
          <path d="M50 58v66M12 82h76" stroke="#0b3b36" strokeWidth="3" opacity="0.3" />
          <rect x="0" y="0" width="58" height="52" rx="9" fill="#ffffff" opacity="0.94" />
          <path d="M29 0v52" stroke="#0d6e63" strokeWidth="3" opacity="0.35" />
        </g>

        <ellipse cx="260" cy="356" rx="196" ry="18" fill="#041d1a" opacity="0.35" />

        <g transform="translate(72 165)">
          <rect x="15" y="20" width="255" height="130" rx="16" fill="#ffffff" />
          <rect x="15" y="20" width="255" height="130" rx="16" fill="none" stroke="#d7e9e6" strokeWidth="2" />

          <g
            transform="translate(100 58)"
            fill="none"
            stroke="#0d6e63"
            strokeWidth="5"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <path d="M40 0 80 20v40L40 80 0 60V20L40 0Z" />
            <path d="M0 20l40 20 40-20M40 40v40" />
          </g>
          <path d="M60 24h16M60 34h9" stroke="#f5a623" strokeWidth="4" strokeLinecap="round" />

          <path
            d="M270 55h48c12 0 22 6 28 16l24 38c3 6 5 12 5 19v22H270V55Z"
            fill="#f5a623"
          />
          <path d="M282 68h32c6 0 11 3 14 8l14 26h-60V68Z" fill="#d9f1ed" />
          <rect x="270" y="128" width="105" height="22" rx="8" fill="#0b3b36" opacity="0.82" />
          <rect x="362" y="110" width="12" height="9" rx="4" fill="#ffffff" />

          <circle cx="90" cy="160" r="30" fill="#0b2b2a" />
          <circle cx="90" cy="160" r="13" fill="#ffffff" />
          <circle cx="90" cy="160" r="5" fill="#0d6e63" />
          <circle cx="320" cy="160" r="30" fill="#0b2b2a" />
          <circle cx="320" cy="160" r="13" fill="#ffffff" />
          <circle cx="320" cy="160" r="5" fill="#0d6e63" />
        </g>
      </svg>

      <div className="hero-float">
        <span className="hero-float__icon">
          <ShieldIcon width={20} height={20} />
        </span>
        <span>
          <strong>نقل آمن</strong>
          <small>تغليف وحماية للأثاث</small>
        </span>
      </div>

      <div className="hero-float hero-float--top">
        <span className="hero-float__icon hero-float__icon--amber">
          <TruckIcon width={20} height={20} />
        </span>
        <span>
          <strong>+50 نقلة</strong>
          <small>كل أسبوع</small>
        </span>
      </div>

      <span className="hero-art__spark">
        <SparkIcon width={18} height={18} />
      </span>
    </div>
  )
}
