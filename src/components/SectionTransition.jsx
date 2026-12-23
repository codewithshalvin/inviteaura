import { motion, useReducedMotion } from 'framer-motion'
import { FloralCorner } from './FloralDecor.jsx'

function BloomingBouquetCrest() {
  return (
    <svg viewBox="0 0 120 70" className="bloom-crest-svg" aria-hidden="true">
      <defs>
        <radialGradient id="crestPetal" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffdf7" />
          <stop offset="60%" stopColor="#f5df92" />
          <stop offset="100%" stopColor="#c89b32" />
        </radialGradient>
        <radialGradient id="crestRose" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff5f8" />
          <stop offset="65%" stopColor="#f4b8cb" />
          <stop offset="100%" stopColor="#c87292" />
        </radialGradient>
      </defs>
      {/* Leaves */}
      <path d="M22 50 C14 34, 24 22, 42 26 C36 38, 30 46, 22 50 Z" fill="#0b8574" stroke="#e2bc63" strokeWidth="0.8" />
      <path d="M98 50 C106 34, 96 22, 78 26 C84 38, 90 46, 98 50 Z" fill="#0b8574" stroke="#e2bc63" strokeWidth="0.8" />
      {/* Side Rose Buds */}
      <circle cx="36" cy="36" r="10" fill="url(#crestRose)" />
      <circle cx="84" cy="36" r="10" fill="url(#crestRose)" />
      {/* Center Blooming Flower */}
      <g transform="translate(60, 34)">
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill="url(#crestPetal)" />
        <ellipse cx="14" cy="0" rx="13" ry="8" fill="url(#crestPetal)" />
        <ellipse cx="0" cy="14" rx="8" ry="13" fill="url(#crestPetal)" />
        <ellipse cx="-14" cy="0" rx="13" ry="8" fill="url(#crestPetal)" />
        <ellipse cx="10" cy="-10" rx="7" ry="11" transform="rotate(45 10 -10)" fill="url(#crestPetal)" opacity="0.95" />
        <ellipse cx="-10" cy="-10" rx="7" ry="11" transform="rotate(-45 -10 -10)" fill="url(#crestPetal)" opacity="0.95" />
        <circle cx="0" cy="0" r="7" fill="#d4af37" />
      </g>
    </svg>
  )
}

export default function SectionTransition({ children, showBouquets = true }) {
  const reducedMotion = useReducedMotion()

  return (
    <div className="section-transition-stage">
      <motion.div
        className="section-transition-inner"
        initial={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 36, scale: 0.98 }
        }
        whileInView={
          reducedMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      >
        {showBouquets && (
          <>
            {/* Blooming Bouquet Crest & Corner Bouquets on Page Transition */}
            <motion.div
              className="transition-bloom-crest"
              aria-hidden="true"
              initial={reducedMotion ? { opacity: 0 } : { scale: 0.2, opacity: 0, y: 12 }}
              whileInView={reducedMotion ? { opacity: 1 } : { scale: [0.2, 1.12, 1], opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <BloomingBouquetCrest />
            </motion.div>

            <motion.div
              className="transition-bouquet transition-bouquet-left"
              aria-hidden="true"
              initial={reducedMotion ? { opacity: 0 } : { scale: 0.25, opacity: 0, rotate: -18 }}
              whileInView={reducedMotion ? { opacity: 0.85 } : { scale: 1, opacity: 0.88, rotate: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <FloralCorner className="bouquet-svg" />
            </motion.div>

            <motion.div
              className="transition-bouquet transition-bouquet-right"
              aria-hidden="true"
              initial={reducedMotion ? { opacity: 0 } : { scale: 0.25, opacity: 0, rotate: 18 }}
              whileInView={reducedMotion ? { opacity: 0.85 } : { scale: 1, opacity: 0.88, rotate: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <FloralCorner className="bouquet-svg bouquet-mirror" />
            </motion.div>
          </>
        )}

        {children}
      </motion.div>
    </div>
  )
}
