import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RingPlate } from './FloralDecor.jsx'

function FlipCube({ label, value }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [spun, setSpun] = useState(0)
  const reducedMotion = useReducedMotion()
  const formatted = String(value).padStart(2, '0')

  const handleMove = (e) => {
    if (reducedMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: -py * 18, y: px * 18 })
  }

  return (
    <div
      className="count-cube-stage"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <motion.button
        type="button"
        className="count-cube-3d"
        onClick={() => setSpun((s) => s + 360)}
        aria-label={`${formatted} ${label}`}
        animate={{
          rotateX: reducedMotion ? 0 : tilt.x,
          rotateY: reducedMotion ? 0 : tilt.y + spun,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 16 }}
      >
        <div className="count-cube-rim" />
        <div className="count-digit-slot">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.b
              key={formatted}
              initial={reducedMotion ? { opacity: 0 } : { rotateX: -85, opacity: 0, y: -12 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { rotateX: 85, opacity: 0, y: 12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              {formatted}
            </motion.b>
          </AnimatePresence>
        </div>
        <span className="count-mini-heart" aria-hidden="true">♥</span>
        <span className="count-cube-label">{label}</span>
      </motion.button>
    </div>
  )
}

export default function Countdown({ start }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const s = Math.max(0, Math.floor((new Date(start) - now) / 1000))
  const parts = {
    Days: Math.floor(s / 86400),
    Hours: Math.floor(s / 3600) % 24,
    Minutes: Math.floor(s / 60) % 60,
    Seconds: s % 60,
  }

  return (
    <section className="section-teal">
      <div className="countdown-ring-badge">
        <RingPlate size="sm" />
      </div>
      <p className="cel-eyebrow">Save The Moment</p>
      <h2>Counting Down to the Ring Exchange</h2>
      <div className="cel-heart-divider" aria-hidden="true">
        <span /><i>♥</i><span />
      </div>
      <p className="cel-subtitle">
        ✦ Every second brings us closer to the official ring ceremony. Tap any 3D prism to spin it. ✦
      </p>
      {now >= new Date(start) ? (
        <p className="big gold-text">The engagement celebration has begun!</p>
      ) : (
        <div className="count-3d-grid">
          {Object.entries(parts).map(([k, v]) => (
            <FlipCube key={k} label={k} value={v} />
          ))}
        </div>
      )}
    </section>
  )
}
