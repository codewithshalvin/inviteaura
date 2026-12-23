const BLOSSOMS = [
  { top: '8%', left: '6%', size: 68, delay: '0s', depth: 'near', kind: 'ivory' },
  { top: '14%', right: '6%', size: 74, delay: '1.1s', depth: 'near', kind: 'rose' },
  { top: '26%', left: '11%', size: 52, delay: '2.2s', depth: 'mid', kind: 'rose' },
  { top: '31%', right: '11%', size: 58, delay: '0.7s', depth: 'mid', kind: 'ivory' },
  { top: '44%', left: '4%', size: 64, delay: '1.9s', depth: 'near', kind: 'ivory' },
  { top: '49%', right: '5%', size: 66, delay: '2.7s', depth: 'near', kind: 'rose' },
  { top: '62%', left: '9%', size: 50, delay: '0.5s', depth: 'mid', kind: 'rose' },
  { top: '68%', right: '9%', size: 56, delay: '1.6s', depth: 'mid', kind: 'ivory' },
  { top: '80%', left: '6%', size: 70, delay: '2.5s', depth: 'near', kind: 'ivory' },
  { top: '86%', right: '7%', size: 62, delay: '0.9s', depth: 'near', kind: 'rose' },
  { top: '16%', left: '23%', size: 42, delay: '1.4s', depth: 'far', kind: 'ivory' },
  { top: '22%', right: '24%', size: 44, delay: '2.8s', depth: 'far', kind: 'rose' },
  { top: '38%', left: '21%', size: 38, delay: '0.3s', depth: 'far', kind: 'rose' },
  { top: '42%', right: '20%', size: 42, delay: '1.7s', depth: 'far', kind: 'ivory' },
  { top: '57%', left: '24%', size: 40, delay: '2.1s', depth: 'far', kind: 'ivory' },
  { top: '63%', right: '22%', size: 44, delay: '0.6s', depth: 'far', kind: 'rose' },
  { top: '76%', left: '22%', size: 38, delay: '1.3s', depth: 'far', kind: 'rose' },
  { top: '82%', right: '25%', size: 42, delay: '2.4s', depth: 'far', kind: 'ivory' },
]

const SPARKLES = [
  { top: '15%', left: '16%', delay: '0s' },
  { top: '28%', right: '18%', delay: '0.8s' },
  { top: '39%', left: '14%', delay: '1.6s' },
  { top: '52%', right: '15%', delay: '2.3s' },
  { top: '66%', left: '17%', delay: '0.4s' },
  { top: '74%', right: '16%', delay: '1.2s' },
  { top: '88%', left: '15%', delay: '2.0s' },
  { top: '90%', right: '18%', delay: '2.8s' },
]

function BlossomSVG({ size, kind }) {
  const petalFill = kind === 'rose' ? 'url(#bgRosePetal)' : 'url(#bgIvoryPetal)'
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="bgIvoryPetal" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="65%" stopColor="#f2e3be" />
          <stop offset="100%" stopColor="#c8a454" />
        </radialGradient>
        <radialGradient id="bgRosePetal" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff5f8" />
          <stop offset="65%" stopColor="#f4b8cb" />
          <stop offset="100%" stopColor="#c87292" />
        </radialGradient>
        <radialGradient id="bgCenter" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fae8a8" />
          <stop offset="70%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8b6314" />
        </radialGradient>
      </defs>
      {/* Emerald Leaves */}
      <path d="M18 82 C16 62, 26 52, 42 50 C36 66, 30 76, 18 82 Z" fill="#0b8574" opacity="0.85" />
      <path d="M82 18 C62 16, 52 26, 50 42 C66 36, 76 30, 82 18 Z" fill="#0b8574" opacity="0.85" />
      {/* Petals */}
      <ellipse cx="50" cy="24" rx="14" ry="20" fill={petalFill} />
      <ellipse cx="76" cy="50" rx="20" ry="14" fill={petalFill} />
      <ellipse cx="50" cy="76" rx="14" ry="20" fill={petalFill} />
      <ellipse cx="24" cy="50" rx="20" ry="14" fill={petalFill} />
      <ellipse cx="68" cy="32" rx="12" ry="18" transform="rotate(45 68 32)" fill={petalFill} opacity="0.92" />
      <ellipse cx="68" cy="68" rx="12" ry="18" transform="rotate(-45 68 68)" fill={petalFill} opacity="0.92" />
      <ellipse cx="32" cy="68" rx="12" ry="18" transform="rotate(45 32 68)" fill={petalFill} opacity="0.92" />
      <ellipse cx="32" cy="32" rx="12" ry="18" transform="rotate(-45 32 32)" fill={petalFill} opacity="0.92" />
      <circle cx="50" cy="50" r="11" fill="url(#bgCenter)" />
    </svg>
  )
}

function GarlandStrand({ posClass }) {
  return (
    <svg className={`garland-strand ${posClass}`} viewBox="0 0 120 400" fill="none" aria-hidden="true">
      <path d="M60 0 Q44 95 60 190 Q76 285 60 375" stroke="#d4af37" strokeWidth="2" />
      {[34, 86, 138, 190, 242, 294, 344].map((y, idx) => (
        <g key={y} transform={`translate(${idx % 2 === 0 ? 52 : 68}, ${y})`}>
          <circle cx="0" cy="0" r="13" fill={idx % 3 === 0 ? '#f7cde0' : '#faf4e4'} stroke="#d4af37" strokeWidth="1" />
          <circle cx="0" cy="0" r="4.5" fill="#d4af37" />
        </g>
      ))}
      <circle cx="60" cy="382" r="9" fill="#d4af37" />
    </svg>
  )
}

export default function StageBackdrop() {
  return (
    <div className="stage-backdrop" aria-hidden="true">
      {/* 3D Pleated Silk Curtains & Top Fairy Lights */}
      <div className="curtain curtain-left" />
      <div className="curtain curtain-right" />
      <div className="curtain-valance" />
      <div className="backdrop-fairy-arc" />

      {/* Hanging Floral Garlands */}
      <GarlandStrand posClass="garland-left" />
      <GarlandStrand posClass="garland-mid-left" />
      <GarlandStrand posClass="garland-mid-right" />
      <GarlandStrand posClass="garland-right" />

      {/* Floating Gold Sparkles */}
      {SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="bg-sparkle"
          style={{ top: s.top, left: s.left, right: s.right, animationDelay: s.delay }}
        >
          ✦
        </span>
      ))}

      {/* 3D Floating Flowers */}
      {BLOSSOMS.map((b, idx) => (
        <div
          key={idx}
          className={`bg-blossom bg-blossom-${b.depth}`}
          style={{
            top: b.top,
            left: b.left,
            right: b.right,
            animationDelay: b.delay,
          }}
        >
          <BlossomSVG size={b.size} kind={b.kind} />
        </div>
      ))}
    </div>
  )
}
