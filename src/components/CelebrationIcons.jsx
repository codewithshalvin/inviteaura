export function Hearts3DIcon() {
  return (
    <svg viewBox="0 0 110 100" className="cel-svg-3d" aria-hidden="true">
      <defs>
        <linearGradient id="goldHeartGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3bd" />
          <stop offset="45%" stopColor="#e4be55" />
          <stop offset="100%" stopColor="#9c7018" />
        </linearGradient>
        <linearGradient id="roseAccent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9ebb" />
          <stop offset="100%" stopColor="#d9537d" />
        </linearGradient>
        <filter id="softDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#15204b" floodOpacity="0.22" />
        </filter>
      </defs>
      <g filter="url(#softDrop)">
        <path
          d="M40 76 C22 62, 12 49, 12 36 C12 25, 21 18, 30 18 C36 18, 41 21, 44 26 C47 21, 52 18, 58 18 C67 18, 76 25, 76 36 C76 49, 66 62, 48 76 L44 79 Z"
          fill="none"
          stroke="url(#goldHeartGrad)"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M66 72 C52 61, 44 50, 44 39 C44 30, 51 24, 59 24 C64 24, 68 27, 70 31 C72 27, 76 24, 81 24 C89 24, 96 30, 96 39 C96 50, 88 61, 74 72 L70 75 Z"
          fill="none"
          stroke="url(#goldHeartGrad)"
          strokeWidth="8.5"
          strokeLinejoin="round"
        />
      </g>
      <path d="M22 18 C18 14, 14 17, 17 22 L22 26 L27 22 C30 17, 26 14, 22 18 Z" fill="url(#roseAccent)" />
      <path d="M84 74 C80 70, 76 73, 79 78 L84 82 L89 78 C92 73, 88 70, 84 74 Z" fill="url(#roseAccent)" />
    </svg>
  )
}

export function Calendar3DIcon() {
  return (
    <svg viewBox="0 0 110 100" className="cel-svg-3d" aria-hidden="true">
      <defs>
        <linearGradient id="calTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff9ebb" />
          <stop offset="100%" stopColor="#d9537d" />
        </linearGradient>
        <linearGradient id="calBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e4dcf0" />
        </linearGradient>
        <filter id="calDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="7" stdDeviation="4.5" floodColor="#15204b" floodOpacity="0.22" />
        </filter>
      </defs>
      <g transform="rotate(-8 55 50)" filter="url(#calDrop)">
        <rect x="20" y="22" width="68" height="62" rx="14" fill="url(#calBody)" stroke="#d4c7e3" strokeWidth="1.5" />
        <path d="M20 36 C20 26, 26 22, 34 22 H74 C82 22, 88 26, 88 36 V42 H20 Z" fill="url(#calTop)" />
        <rect x="34" y="14" width="7" height="16" rx="3.5" fill="#e4be55" stroke="#9c7018" strokeWidth="1" />
        <rect x="67" y="14" width="7" height="16" rx="3.5" fill="#e4be55" stroke="#9c7018" strokeWidth="1" />
        <path
          d="M54 71 C46 65, 42 60, 42 54 C42 50, 45 47, 49 47 C51.5 47, 53.3 48.4, 54 50.2 C54.7 48.4, 56.5 47, 59 47 C63 47, 66 50, 66 54 C66 60, 62 65, 54 71 Z"
          fill="url(#calTop)"
        />
      </g>
    </svg>
  )
}

export function MapPin3DIcon() {
  return (
    <svg viewBox="0 0 110 100" className="cel-svg-3d" aria-hidden="true">
      <defs>
        <linearGradient id="pinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff94b2" />
          <stop offset="100%" stopColor="#d44572" />
        </linearGradient>
        <filter id="pinDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#15204b" floodOpacity="0.22" />
        </filter>
      </defs>
      <g filter="url(#pinDrop)">
        {/* Folded 3D Map */}
        <polygon points="14,68 38,56 38,82 14,90" fill="#d9e4f5" stroke="#b9c8e2" strokeWidth="1" />
        <polygon points="38,56 66,64 66,88 38,82" fill="#eef3fc" stroke="#b9c8e2" strokeWidth="1" />
        <polygon points="66,64 94,54 94,80 66,88" fill="#cfe2d8" stroke="#b2cbbd" strokeWidth="1" />
        <path d="M22 76 L38 68 L66 76 L88 66" stroke="#b89ae0" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* 3D Location Pin */}
        <path
          d="M54 14 C40 14, 30 24, 30 37 C30 53, 54 74, 54 74 C54 74, 78 53, 78 37 C78 24, 68 14, 54 14 Z"
          fill="url(#pinGrad)"
        />
        <circle cx="54" cy="36" r="10" fill="#fff6f8" />
      </g>
    </svg>
  )
}

export function ClockFloral3DIcon() {
  return (
    <svg viewBox="0 0 110 100" className="cel-svg-3d" aria-hidden="true">
      <defs>
        <linearGradient id="clockGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2be" />
          <stop offset="50%" stopColor="#e4be55" />
          <stop offset="100%" stopColor="#9c7018" />
        </linearGradient>
        <filter id="clockDrop" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#15204b" floodOpacity="0.22" />
        </filter>
      </defs>
      <g filter="url(#clockDrop)">
        <circle cx="54" cy="48" r="30" fill="#fff9f0" stroke="url(#clockGold)" strokeWidth="6" />
        <circle cx="54" cy="48" r="24" fill="#f7effa" stroke="#d8c8eb" strokeWidth="1" />
        <line x1="54" y1="48" x2="54" y2="32" stroke="#2c3566" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="54" y1="48" x2="66" y2="54" stroke="#2c3566" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="54" cy="48" r="3.5" fill="#d4af37" />
      </g>
      {/* Floral Cluster */}
      <g transform="translate(28, 72)">
        <circle cx="0" cy="0" r="8" fill="#ff9ebb" />
        <circle cx="0" cy="0" r="3" fill="#ffe699" />
        <circle cx="13" cy="6" r="6.5" fill="#f7b7cd" />
        <circle cx="13" cy="6" r="2.5" fill="#ffe699" />
        <ellipse cx="-10" cy="-4" rx="6" ry="3.5" transform="rotate(-30 -10 -4)" fill="#2d9d8a" />
      </g>
      <g transform="translate(80, 72)">
        <circle cx="0" cy="0" r="7.5" fill="#fff6e0" stroke="#e4be55" strokeWidth="1" />
        <circle cx="0" cy="0" r="3" fill="#d4af37" />
        <ellipse cx="10" cy="-4" rx="6" ry="3.5" transform="rotate(30 10 -4)" fill="#2d9d8a" />
      </g>
    </svg>
  )
}
