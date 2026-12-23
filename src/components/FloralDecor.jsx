export function FloralCorner({ className = '' }) {
  return (
    <svg
      className={`floral-corner ${className}`}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="petalIvory" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="60%" stopColor="#f3e6c8" />
          <stop offset="100%" stopColor="#d6b97a" />
        </radialGradient>
        <radialGradient id="petalGold" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fae8a8" />
          <stop offset="65%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8d6516" />
        </radialGradient>
        <linearGradient id="leafTeal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14b8a0" />
          <stop offset="55%" stopColor="#087a6b" />
          <stop offset="100%" stopColor="#03352f" />
        </linearGradient>
      </defs>

      {/* Foliage Leaves */}
      <path d="M18 148 C14 112, 34 86, 62 78 C52 108, 42 134, 18 148 Z" fill="url(#leafTeal)" stroke="#d4af37" strokeWidth="0.8" />
      <path d="M148 18 C112 14, 86 34, 78 62 C108 52, 134 42, 148 18 Z" fill="url(#leafTeal)" stroke="#d4af37" strokeWidth="0.8" />
      <path d="M36 108 C22 76, 36 46, 68 38 C64 68, 56 92, 36 108 Z" fill="url(#leafTeal)" opacity="0.92" stroke="#f5df92" strokeWidth="0.7" />
      <path d="M108 36 C76 22, 46 36, 38 68 C68 64, 92 56, 108 36 Z" fill="url(#leafTeal)" opacity="0.92" stroke="#f5df92" strokeWidth="0.7" />

      {/* Gold Sprigs & Buds */}
      <path d="M24 134 Q68 88 134 24" stroke="url(#petalGold)" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <circle cx="118" cy="36" r="4.5" fill="url(#petalGold)" />
      <circle cx="36" cy="118" r="4.5" fill="url(#petalGold)" />
      <circle cx="88" cy="24" r="3" fill="#f6e199" />
      <circle cx="24" cy="88" r="3" fill="#f6e199" />

      {/* Secondary Blossom (Top Right) */}
      <g transform="translate(96, 38)">
        <ellipse cx="0" cy="-11" rx="7" ry="12" fill="url(#petalIvory)" />
        <ellipse cx="11" cy="0" rx="12" ry="7" fill="url(#petalIvory)" />
        <ellipse cx="0" cy="11" rx="7" ry="12" fill="url(#petalIvory)" />
        <ellipse cx="-11" cy="0" rx="12" ry="7" fill="url(#petalIvory)" />
        <circle cx="0" cy="0" r="5" fill="url(#petalGold)" />
      </g>

      {/* Secondary Blossom (Bottom Left) */}
      <g transform="translate(38, 96)">
        <ellipse cx="0" cy="-11" rx="7" ry="12" fill="url(#petalIvory)" />
        <ellipse cx="11" cy="0" rx="12" ry="7" fill="url(#petalIvory)" />
        <ellipse cx="0" cy="11" rx="7" ry="12" fill="url(#petalIvory)" />
        <ellipse cx="-11" cy="0" rx="12" ry="7" fill="url(#petalIvory)" />
        <circle cx="0" cy="0" r="5" fill="url(#petalGold)" />
      </g>

      {/* Main Hero Rose/Lotus Blossom */}
      <g transform="translate(48, 48)">
        <ellipse cx="0" cy="-18" rx="11" ry="17" fill="url(#petalIvory)" />
        <ellipse cx="18" cy="0" rx="17" ry="11" fill="url(#petalIvory)" />
        <ellipse cx="0" cy="18" rx="11" ry="17" fill="url(#petalIvory)" />
        <ellipse cx="-18" cy="0" rx="17" ry="11" fill="url(#petalIvory)" />
        <ellipse cx="12" cy="-12" rx="10" ry="15" transform="rotate(45 12 -12)" fill="url(#petalIvory)" opacity="0.95" />
        <ellipse cx="12" cy="12" rx="10" ry="15" transform="rotate(-45 12 12)" fill="url(#petalIvory)" opacity="0.95" />
        <ellipse cx="-12" cy="12" rx="10" ry="15" transform="rotate(45 -12 12)" fill="url(#petalIvory)" opacity="0.95" />
        <ellipse cx="-12" cy="-12" rx="10" ry="15" transform="rotate(-45 -12 -12)" fill="url(#petalIvory)" opacity="0.95" />
        <circle cx="0" cy="0" r="10" fill="url(#petalGold)" />
        <circle cx="-2" cy="-2" r="4" fill="#fff9e2" opacity="0.85" />
      </g>
    </svg>
  )
}

export function RingPlate({ className = '', size = 'md' }) {
  return (
    <div className={`ring-plate ring-plate-${size} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 280 190" fill="none" className="ring-plate-svg">
        <defs>
          <radialGradient id="plateGold" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fff2be" />
            <stop offset="35%" stopColor="#e3c059" />
            <stop offset="75%" stopColor="#b98a24" />
            <stop offset="100%" stopColor="#7a5710" />
          </radialGradient>
          <radialGradient id="velvetCenter" cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#0d9b88" />
            <stop offset="55%" stopColor="#06534a" />
            <stop offset="100%" stopColor="#032622" />
          </radialGradient>
          <linearGradient id="ringBand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff6cf" />
            <stop offset="35%" stopColor="#f0cf6e" />
            <stop offset="70%" stopColor="#c59427" />
            <stop offset="100%" stopColor="#865f12" />
          </linearGradient>
          <linearGradient id="diamondGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#d8f3ff" />
            <stop offset="100%" stopColor="#8ecae6" />
          </linearGradient>
          <filter id="plateShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#000000" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Ornate Scalloped Gold Platter */}
        <g filter="url(#plateShadow)">
          <ellipse cx="140" cy="108" rx="122" ry="64" fill="url(#plateGold)" stroke="#fae8a8" strokeWidth="1.5" />
          <ellipse cx="140" cy="104" rx="112" ry="56" fill="none" stroke="#805b10" strokeWidth="1.2" strokeDasharray="4 4" />
          <ellipse cx="140" cy="104" rx="96" ry="46" fill="url(#velvetCenter)" stroke="#f6e199" strokeWidth="1.8" />
        </g>

        {/* Floral Petals around Velvet Cushion */}
        <g opacity="0.95">
          <ellipse cx="56" cy="96" rx="8" ry="5" transform="rotate(-20 56 96)" fill="#fff8e6" />
          <ellipse cx="64" cy="118" rx="9" ry="5" transform="rotate(24 64 118)" fill="#f4e2b8" />
          <ellipse cx="222" cy="94" rx="8" ry="5" transform="rotate(20 222 94)" fill="#fff8e6" />
          <ellipse cx="215" cy="116" rx="9" ry="5" transform="rotate(-22 215 116)" fill="#f4e2b8" />
          <circle cx="80" cy="134" r="5" fill="#d4af37" />
          <circle cx="200" cy="134" r="5" fill="#d4af37" />
        </g>

        {/* Left Engagement Ring (Groom's Band) */}
        <g transform="translate(114, 96) rotate(-14)">
          <ellipse cx="0" cy="12" rx="22" ry="9" fill="#021b18" opacity="0.55" />
          <ellipse cx="0" cy="0" rx="24" ry="22" fill="none" stroke="url(#ringBand)" strokeWidth="6.5" />
          <ellipse cx="0" cy="0" rx="21" ry="19" fill="none" stroke="#fff7d6" strokeWidth="1" opacity="0.7" />
        </g>

        {/* Right Engagement Ring (Bride's Solitaire) */}
        <g transform="translate(160, 92) rotate(12)">
          <ellipse cx="0" cy="13" rx="23" ry="9" fill="#021b18" opacity="0.55" />
          <ellipse cx="0" cy="0" rx="24" ry="22" fill="none" stroke="url(#ringBand)" strokeWidth="5.5" />
          {/* Solitaire Diamond Crown */}
          <polygon points="0,-32 10,-22 0,-13 -10,-22" fill="url(#diamondGrad)" stroke="#ffffff" strokeWidth="1" />
          <line x1="-10" y1="-22" x2="10" y2="-22" stroke="#ffffff" strokeWidth="0.9" opacity="0.9" />
          <line x1="0" y1="-32" x2="0" y2="-13" stroke="#b8e4f9" strokeWidth="0.8" />
        </g>

        {/* Specular Sparkles */}
        <g className="ring-sparkle">
          <path d="M162 44 L164 52 L172 54 L164 56 L162 64 L160 56 L152 54 L160 52 Z" fill="#fffdf2" />
          <path d="M104 64 L105.5 69 L110 70.5 L105.5 72 L104 77 L102.5 72 L98 70.5 L102.5 69 Z" fill="#f6e199" />
        </g>
      </svg>
    </div>
  )
}
