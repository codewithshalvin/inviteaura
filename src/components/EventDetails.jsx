import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, Hand, RotateCw } from 'lucide-react'
import {
  Hearts3DIcon,
  Calendar3DIcon,
  MapPin3DIcon,
  ClockFloral3DIcon,
} from './CelebrationIcons.jsx'

function CelebrationCard({ Icon, label, value, backNote, delay }) {
  const [flipped, setFlipped] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const reducedMotion = useReducedMotion()

  const handleMove = (e) => {
    if (reducedMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: -py * 14, y: px * 14 })
  }

  return (
    <motion.li
      className="cel-card-stage"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: reducedMotion ? 0 : delay }}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <motion.button
        type="button"
        className="cel-card-3d"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${label}: ${value}. Tap to flip for more details.`}
        animate={{
          rotateX: reducedMotion ? 0 : tilt.x,
          rotateY: (flipped ? 180 : 0) + (reducedMotion ? 0 : tilt.y),
        }}
        transition={{ type: 'spring', stiffness: 170, damping: 18 }}
      >
        <div className="cel-face cel-front">
          <span className="cel-arrow-badge" aria-hidden="true">
            <ChevronRight size={14} />
          </span>
          <div className="cel-icon-wrap">
            <Icon />
          </div>
          <div className="cel-content">
            <span className="cel-label">{label}</span>
            <strong className="cel-value">{value}</strong>
            <span className="cel-mini-heart" aria-hidden="true">♥</span>
            <span className="cel-pill">
              <Hand size={12} aria-hidden="true" /> Tap to flip
            </span>
          </div>
        </div>

        <div className="cel-face cel-back">
          <span className="cel-arrow-badge" aria-hidden="true">
            <RotateCw size={13} />
          </span>
          <span className="cel-label">{label}</span>
          <p className="cel-note">{backNote}</p>
          <span className="cel-pill">
            <RotateCw size={12} aria-hidden="true" /> Flip back
          </span>
        </div>
      </motion.button>
    </motion.li>
  )
}

export default function EventDetails({ data }) {
  const cards = [
    {
      Icon: Hearts3DIcon,
      label: 'The Couple',
      value: data.hosts,
      backNote: 'Two families uniting with joy and elders’ blessings as Alin & Allwyn begin their journey together.',
    },
    {
      Icon: Calendar3DIcon,
      label: 'Date',
      value: `${data.day}, ${data.date}`,
      backNote: 'Mark your calendar to bless Alin & Allwyn on this auspicious Friday.',
    },
    {
      Icon: MapPin3DIcon,
      label: 'Venue',
      value: data.venue,
      backNote: `${data.venue}, ${data.address} — followed by celebratory feast.`,
    },
    {
      Icon: ClockFloral3DIcon,
      label: 'Ceremony Time',
      value: data.time,
      backNote: 'Welcome reception at 10:00 AM, Ring Exchange at 10:30 AM.',
    },
  ]

  return (
    <section id="details" className="section-celebration">
      <div className="fairy-lights fairy-lights-left" aria-hidden="true" />
      <div className="fairy-lights fairy-lights-right" aria-hidden="true" />

      <p className="cel-eyebrow">You’re Invited To</p>
      <h2>The Celebration</h2>
      <div className="cel-heart-divider" aria-hidden="true">
        <span /><i>♥</i><span />
      </div>
      <p className="cel-subtitle">
        ✦ Tilt or tap each 3D gold-embossed card to reveal celebration notes. ✦
      </p>

      <ul className="cel-grid">
        {cards.map((c, idx) => (
          <CelebrationCard key={c.label} {...c} delay={idx * 0.08} />
        ))}
      </ul>

      <div className="cel-footer-flourish" aria-hidden="true">
        <span />
        <p>♥ Let’s Celebrate Together ♥</p>
        <span />
      </div>
    </section>
  )
}
