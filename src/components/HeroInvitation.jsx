import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RotateCw } from 'lucide-react'
import { FloralCorner, RingPlate } from './FloralDecor.jsx'

export default function HeroInvitation({ data }) {
  const [flipped, setFlipped] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const reducedMotion = useReducedMotion()

  const handlePointerMove = (e) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -py * 12, y: px * 14 })
  }

  return (
    <header className="hero">
      <div
        className="hero-3d-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <motion.div
          className="hero-3d-card"
          onClick={() => setFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label="3D Engagement Card. Press to flip between invitation details and couple portrait."
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setFlipped((f) => !f)
            }
          }}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
          animate={{
            opacity: 1,
            y: 0,
            rotateX: reducedMotion ? 0 : tilt.x,
            rotateY: (flipped ? 180 : 0) + (reducedMotion ? 0 : tilt.y),
          }}
          transition={{
            opacity: { duration: 0.7 },
            y: { duration: 0.7 },
            rotateY: { type: 'spring', stiffness: 135, damping: 18 },
            rotateX: { type: 'spring', stiffness: 160, damping: 20 },
          }}
        >
          {/* Front Face: Royal Blue, Emerald Teal, Gold Foil, Flowers & Ring Plate */}
          <div className="hero-card-face hero-card-front">
            <FloralCorner className="floral-tl hero-floral-3d" />
            <FloralCorner className="floral-tr hero-floral-3d" />
            <FloralCorner className="floral-bl hero-floral-3d" />
            <FloralCorner className="floral-br hero-floral-3d" />

            <div className="hero-ring-3d">
              <RingPlate size="md" />
            </div>

            <p className="hero-eyebrow">{data.title}</p>
            <h1>{data.hosts}</h1>
            <div className="hero-divider" aria-hidden="true">
              <span /><i>♥</i><span />
            </div>
            <p className="hero-wording">{data.wording}</p>
            <p className="when">{data.day}, {data.date}</p>
            <p className="venue-pill">{data.venue} • {data.address}</p>
          </div>

          {/* Back Face: Couple Portrait & Floral Arch */}
          <div className="hero-card-face hero-card-back">
            <FloralCorner className="floral-tl hero-floral-3d" />
            <FloralCorner className="floral-tr hero-floral-3d" />
            <FloralCorner className="floral-bl hero-floral-3d" />
            <FloralCorner className="floral-br hero-floral-3d" />

            <span className="hero-eyebrow">Our Engagement</span>
            <div className="couple-portrait-frame">
              <img src={data.coupleImage} alt={`${data.hosts} portrait`} />
            </div>
            <h2 style={{ margin: 0, color: '#15204b' }}>{data.hosts}</h2>
            <p className="hero-wording">{data.time} • {data.venue}</p>
          </div>
        </motion.div>
      </div>

      <div className="hero-controls">
        <button
          type="button"
          className="btn"
          onClick={() => setFlipped((f) => !f)}
        >
          <RotateCw size={16} aria-hidden="true" />
          {flipped ? 'View Invitation Front' : 'Flip for Couple Portrait'}
        </button>
        <a className="btn btn-outline" href="#details">
          Celebration Details
        </a>
      </div>
    </header>
  )
}
