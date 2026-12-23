import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'

export default function EventTimeline({ items }) {
  const [active, setActive] = useState(1)
  const reducedMotion = useReducedMotion()

  const step = (dir) => setActive((i) => (i + dir + items.length) % items.length)

  return (
    <section id="schedule" className="section-silk">
      <p className="cel-eyebrow">Order Of Events</p>
      <h2>Ceremony Schedule</h2>
      <div className="cel-heart-divider" aria-hidden="true">
        <span /><i>♥</i><span />
      </div>
      <p className="cel-subtitle">✦ Select a ceremony moment to bring it forward in 3D. ✦</p>

      <div className="schedule-3d-deck" role="region" aria-label="Interactive 3D Ceremony Schedule">
        {items.map(([time, name, note], idx) => {
          const offset = idx - active
          const isCurrent = idx === active

          return (
            <motion.button
              type="button"
              key={name}
              onClick={() => setActive(idx)}
              aria-pressed={isCurrent}
              className={`schedule-3d-card ${isCurrent ? 'is-active' : ''}`}
              animate={
                reducedMotion
                  ? { opacity: isCurrent ? 1 : 0.78, scale: isCurrent ? 1 : 0.96 }
                  : {
                      x: offset * 24,
                      z: isCurrent ? 48 : -Math.abs(offset) * 36,
                      rotateY: offset * -14,
                      scale: isCurrent ? 1.03 : 0.91,
                      opacity: isCurrent ? 1 : 0.82,
                    }
              }
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            >
              <div className="schedule-card-top">
                <span className="schedule-step-num">0{idx + 1}</span>
                <time className="schedule-time">{time}</time>
              </div>
              <h3>{name}</h3>
              <p>{note}</p>
              {isCurrent && (
                <span className="schedule-active-pill">
                  <Sparkles size={13} aria-hidden="true" /> Highlighted Moment
                </span>
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="schedule-controls">
        <button type="button" className="btn btn-outline" onClick={() => step(-1)} aria-label="Previous ceremony moment">
          <ChevronLeft size={16} aria-hidden="true" /> Prev
        </button>
        <button type="button" className="btn btn-outline" onClick={() => step(1)} aria-label="Next ceremony moment">
          Next <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
