import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Gift } from 'lucide-react'
import { FloralCorner, RingPlate } from './FloralDecor.jsx'

function SatinBowSVG() {
  return (
    <svg viewBox="0 0 380 210" className="satin-bow-svg" aria-hidden="true">
      <defs>
        {/* Rich 3D Silk Gold Gradients with Specular Highlights & Fold Shadows */}
        <linearGradient id="bowLoopTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="28%" stopColor="#f3d678" />
          <stop offset="68%" stopColor="#cfa032" />
          <stop offset="100%" stopColor="#8c6112" />
        </linearGradient>
        <linearGradient id="bowLoopInner" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#694609" />
          <stop offset="45%" stopColor="#9e711a" />
          <stop offset="100%" stopColor="#d8ac42" />
        </linearGradient>
        <linearGradient id="bowTailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9c6e16" />
          <stop offset="30%" stopColor="#f4d97e" />
          <stop offset="62%" stopColor="#d4a537" />
          <stop offset="100%" stopColor="#83590f" />
        </linearGradient>
        <linearGradient id="bowHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,252,235,0.58)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <filter id="bowDrop" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#010714" floodOpacity="0.62" />
        </filter>
      </defs>

      <g filter="url(#bowDrop)">
        {/* Left & Right Draping V-Notched Ribbon Tails */}
        <path
          d="M174 102 C146 132, 114 168, 92 198 L124 182 L138 202 C154 168, 170 134, 186 106 Z"
          fill="url(#bowTailGrad)"
          stroke="#fbe8a6"
          strokeWidth="1"
        />
        <path
          d="M206 102 C234 132, 266 168, 288 198 L256 182 L242 202 C226 168, 210 134, 194 106 Z"
          fill="url(#bowTailGrad)"
          stroke="#fbe8a6"
          strokeWidth="1"
        />

        {/* Back Inner Loop Depth (Left & Right) */}
        <path
          d="M180 88 C132 38, 62 32, 56 76 C52 114, 114 118, 176 98 Z"
          fill="url(#bowLoopInner)"
        />
        <path
          d="M200 88 C248 38, 318 32, 324 76 C328 114, 266 118, 204 98 Z"
          fill="url(#bowLoopInner)"
        />

        {/* Sculpted Front Satin Bow Loops (Left & Right) */}
        <path
          d="M178 86 C138 24, 54 18, 48 68 C42 114, 114 126, 176 94 Z"
          fill="url(#bowLoopTop)"
          stroke="#fff4cb"
          strokeWidth="1.2"
        />
        <path
          d="M202 86 C242 24, 326 18, 332 68 C338 114, 266 126, 204 94 Z"
          fill="url(#bowLoopTop)"
          stroke="#fff4cb"
          strokeWidth="1.2"
        />

        {/* Silk Crease Folds Inside Loops */}
        <path
          d="M168 88 C126 52, 74 52, 74 78 C74 100, 124 104, 168 92 Z"
          fill="url(#bowLoopInner)"
          opacity="0.72"
        />
        <path
          d="M212 88 C254 52, 306 52, 306 78 C306 100, 256 104, 212 92 Z"
          fill="url(#bowLoopInner)"
          opacity="0.72"
        />

        {/* Specular Silk Sheen Across Upper Loops */}
        <path
          d="M66 56 C92 34, 136 40, 168 78"
          stroke="url(#bowHighlight)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M314 56 C288 34, 244 40, 212 78"
          stroke="url(#bowHighlight)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />

        {/* Gathered Center Knot Pleats */}
        <path d="M162 82 L182 90 L162 98" stroke="#6d480a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M218 82 L198 90 L218 98" stroke="#6d480a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export default function OpeningEnvelope({ data, onStart, onOpened }) {
  // 'ribbon' -> 'revealed' (doors open, card clickable) -> 'entering' (fade to page)
  const [stage, setStage] = useState('ribbon')
  const [ribbonExitX, setRibbonExitX] = useState(260)
  const [tilt, setTilt] = useState({ x: 5, y: -7 })
  const reducedMotion = useReducedMotion()

  const handleUntieRibbon = (exitDir = 1) => {
    if (stage !== 'ribbon') return
    setRibbonExitX(exitDir * 280)
    onStart()
    setStage('revealed')
  }

  const handleEnterPage = () => {
    if (stage !== 'revealed') return
    setStage('entering')
    setTimeout(onOpened, reducedMotion ? 350 : 650)
  }

  const handlePointerMove = (e) => {
    if (stage === 'entering' || reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: -py * 15, y: px * 17 })
  }

  const doorsOpen = stage === 'revealed' || stage === 'entering'

  return (
    <motion.div
      className="opening"
      initial={{ opacity: 1 }}
      animate={stage === 'entering' ? { opacity: 0, scale: reducedMotion ? 1 : 1.04 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.55 }}
    >
      <div
        className="gatefold-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ x: 5, y: -7 })}
      >
        <div className="card-floor-shadow" aria-hidden="true" />
        <motion.div
          className="gatefold-card"
          animate={
            stage === 'entering'
              ? { rotateX: 0, rotateY: 0, scale: reducedMotion ? 1 : 1.08 }
              : {
                  rotateX: reducedMotion ? 0 : tilt.x,
                  rotateY: reducedMotion ? 0 : tilt.y,
                  scale: doorsOpen ? 1.03 : 1,
                }
          }
          transition={{ type: 'spring', stiffness: 155, damping: 18 }}
        >
          {/* 3D Physical Card Slab Thickness */}
          <div className="card-thickness-bottom" aria-hidden="true" />
          <div className="card-thickness-right" aria-hidden="true" />

          {/* Interior Card: Clickable once ribbon is removed & doors open */}
          <motion.button
            type="button"
            className={`gatefold-interior ${stage === 'revealed' ? 'is-clickable' : ''}`}
            onClick={handleEnterPage}
            disabled={stage !== 'revealed'}
            aria-label="Open invitation card to enter celebration"
            initial={false}
            animate={doorsOpen && !reducedMotion ? { z: 36 } : { z: -6 }}
            transition={{ delay: doorsOpen ? 0.28 : 0, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <FloralCorner className="floral-tl" />
            <FloralCorner className="floral-tr" />
            <FloralCorner className="floral-bl" />
            <FloralCorner className="floral-br" />

            <motion.div
              className="interior-shadow-veil"
              animate={doorsOpen ? { opacity: 0 } : { opacity: 0.9 }}
              transition={{ duration: 0.85, delay: 0.12 }}
            />

            <RingPlate size="sm" />
            <span className="gatefold-interior-label">{data.title}</span>
            <div className="gatefold-interior-names gold-text">{data.hosts}</div>
            <p className="gatefold-interior-date">{data.date} • {data.venue}</p>
            {stage === 'revealed' && (
              <span className="card-tap-badge">Tap Card to Enter ✦</span>
            )}
          </motion.button>

          {/* Left Double-Sided 3D Door (Royal Cobalt Blue) */}
          <motion.div
            className="gatefold-door gatefold-door-left"
            initial={false}
            animate={
              doorsOpen
                ? { rotateY: reducedMotion ? 0 : -142, z: 14, opacity: reducedMotion ? 0 : 1 }
                : { rotateY: 0, z: 14, opacity: 1 }
            }
            transition={{ delay: 0.22, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="door-face door-front door-front-left">
              <FloralCorner className="floral-tl" />
              <FloralCorner className="floral-bl" />
            </div>
            <div className="door-face door-back door-back-left" aria-hidden="true" />
            <div className="door-edge door-edge-right" aria-hidden="true" />
          </motion.div>

          {/* Right Double-Sided 3D Door (Peacock Emerald Teal) */}
          <motion.div
            className="gatefold-door gatefold-door-right"
            initial={false}
            animate={
              doorsOpen
                ? { rotateY: reducedMotion ? 0 : 142, z: 14, opacity: reducedMotion ? 0 : 1 }
                : { rotateY: 0, z: 14, opacity: 1 }
            }
            transition={{ delay: 0.22, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="door-face door-front door-front-right">
              <FloralCorner className="floral-tr" />
              <FloralCorner className="floral-br" />
            </div>
            <div className="door-face door-back door-back-right" aria-hidden="true" />
            <div className="door-edge door-edge-left" aria-hidden="true" />
          </motion.div>

          {/* Draggable Realistic Satin Bow Ribbon & AA Wax Seal */}
          <motion.div
            className={`ribbon-assembly ${stage === 'ribbon' ? 'is-draggable' : ''}`}
            drag={stage === 'ribbon' && !reducedMotion ? 'x' : false}
            dragConstraints={{ left: -240, right: 240 }}
            dragElastic={0.25}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 65 || Math.abs(info.velocity.x) > 300) {
                handleUntieRibbon(info.offset.x >= 0 ? 1 : -1)
              }
            }}
            animate={
              doorsOpen
                ? { x: ribbonExitX, z: 17, opacity: 0, scale: 0.95 }
                : { x: 0, z: 17, opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            style={{ pointerEvents: stage === 'ribbon' ? 'auto' : 'none' }}
          >
            <div className="gatefold-ribbon" aria-hidden="true" />
            <SatinBowSVG />
            <button
              type="button"
              className="wax-seal-btn"
              onClick={() => handleUntieRibbon(1)}
              disabled={stage !== 'ribbon'}
              aria-label="Remove gold ribbon and open doors"
            >
              <span className="wax-seal-inner">AA</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <div className="opening-actions">
        {stage === 'ribbon' ? (
          <button type="button" className="btn-ribbon-pill" onClick={() => handleUntieRibbon(1)}>
            <Gift size={16} aria-hidden="true" /> Remove Ribbon
          </button>
        ) : (
          <button type="button" className="btn-ribbon-pill" onClick={handleEnterPage} disabled={stage === 'entering'}>
            {stage === 'entering' ? 'Entering…' : 'Open Invitation Card'}
          </button>
        )}
      </div>
    </motion.div>
  )
}
