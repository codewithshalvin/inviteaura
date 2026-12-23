import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Gift, RotateCcw, Wand2 } from 'lucide-react'
import { submitRsvp } from '../services/rsvp.js'

const WISH_BADGES = [
  '💍 Happy Engagement!',
  '🌸 Wishing You Both Forever',
  '🥂 Cheers to Your Love!',
  '✨ God Bless You Always',
]

const MAGIC_SPARKLES = [
  { char: '✨', top: '-12px', left: '10%', delay: 0 },
  { char: '🌟', top: '-16px', right: '14%', delay: 0.12 },
  { char: '💫', bottom: '18%', left: '-10px', delay: 0.2 },
  { char: '💖', bottom: '12%', right: '-10px', delay: 0.28 },
  { char: '✨', top: '38%', right: '-12px', delay: 0.16 },
]

function ScratchFoilCard({ onRevealed, revealed }) {
  const canvasRef = useRef(null)
  const scratching = useRef(false)
  const [percent, setPercent] = useState(0)
  const reducedMotion = useReducedMotion()

  const initFoil = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const { width, height } = canvas

    ctx.globalCompositeOperation = 'source-over'
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#c6972c')
    grad.addColorStop(0.35, '#f6e199')
    grad.addColorStop(0.65, '#d4af37')
    grad.addColorStop(1, '#9a7119')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)

    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)'
    for (let x = 14; x < width; x += 28) {
      for (let y = 14; y < height; y += 28) {
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    ctx.fillStyle = '#15204b'
    ctx.font = '600 16px Jost, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('✦ SCRATCH HERE TO UNLOCK MAGIC WISH CARD ✦', width / 2, height / 2 - 6)
    ctx.font = '400 13px Jost, sans-serif'
    ctx.fillText('Rub gold foil with mouse or finger', width / 2, height / 2 + 18)
    setPercent(0)
  }

  useEffect(() => {
    if (!revealed) initFoil()
  }, [revealed])

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current
    if (!canvas || revealed) return
    const rect = canvas.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * canvas.width
    const y = ((clientY - rect.top) / rect.height) * canvas.height
    const ctx = canvas.getContext('2d')

    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(x, y, 24, 0, Math.PI * 2)
    ctx.fill()

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let cleared = 0
    const step = 16
    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] === 0) cleared++
    }
    const pct = Math.min(100, Math.round((cleared / (pixels.length / (4 * step))) * 100))
    setPercent(pct)
    if (pct >= 45) onRevealed()
  }

  return (
    <div className="scratch-card-box">
      <div className="scratch-underlay">
        <Gift size={26} className="scratch-gift-icon" aria-hidden="true" />
        <strong className="scratch-reveal-title">Golden Magic Unlocked!</strong>
        <p className="scratch-reveal-copy">
          “Write your wish below and watch it pop into a magical blessing for Alin &amp; Allwyn!”
        </p>
      </div>

      {!revealed && (
        <canvas
          ref={canvasRef}
          width={420}
          height={150}
          className="scratch-canvas"
          onPointerDown={(e) => {
            scratching.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            scratchAt(e.clientX, e.clientY)
          }}
          onPointerMove={(e) => {
            if (scratching.current) scratchAt(e.clientX, e.clientY)
          }}
          onPointerUp={() => {
            scratching.current = false
          }}
          onPointerCancel={() => {
            scratching.current = false
          }}
        />
      )}

      <div className="scratch-bar-row">
        <span className="scratch-pct">
          {revealed ? '100% Unlocked ✨' : `Scratched: ${percent}%`}
        </span>
        {!revealed ? (
          <button type="button" className="scratch-skip-btn" onClick={() => onRevealed(true)}>
            <Sparkles size={13} aria-hidden="true" /> {reducedMotion ? 'Reveal Magic' : 'Tap to Reveal'}
          </button>
        ) : (
          <button type="button" className="scratch-skip-btn" onClick={() => onRevealed(false)}>
            <RotateCcw size={13} aria-hidden="true" /> Reset Foil
          </button>
        )}
      </div>
    </div>
  )
}

export default function RSVPForm({ slug }) {
  const [revealed, setRevealed] = useState(false)
  const [f, setF] = useState({ name: '', message: '' })
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')
  const reducedMotion = useReducedMotion()

  const set = (e) => setF({ ...f, [e.target.name]: e.target.value })

  const addBadge = (badge) => {
    setF((prev) => ({
      ...prev,
      message: prev.message.includes(badge)
        ? prev.message
        : prev.message
          ? `${prev.message} ${badge}`
          : badge,
    }))
  }

  const send = async (e) => {
    e.preventDefault()
    if (f.name.trim().length < 2) return setError('Enter your name (at least 2 letters).')
    if (f.message.trim().length < 3) return setError('Write a magical wish (at least 3 letters).')
    setError('')
    setStatus('sending')
    try {
      await submitRsvp({ name: f.name.trim(), message: f.message.trim(), slug })
      setStatus('done')
    } catch {
      setStatus('idle')
      setError('Your wish could not be saved. Please try again.')
    }
  }

  const resetWish = () => {
    setF({ name: '', message: '' })
    setError('')
    setStatus('idle')
  }

  return (
    <section id="wish" className="section-teal">
      <p className="cel-eyebrow">Scratch &amp; Cast a Blessing</p>
      <h2>Magical Wish Card</h2>
      <div className="cel-heart-divider" aria-hidden="true">
        <span /><i>♥</i><span />
      </div>
      <p className="cel-subtitle">
        ✦ Scratch the golden foil, write your wish in the magic card, and watch it pop into a magical wish! ✦
      </p>

      <div className="wish-card-shell">
        <ScratchFoilCard
          revealed={revealed}
          onRevealed={(next = true) => setRevealed(next)}
        />

        {status === 'done' ? (
          <motion.div
            className="wish-keepsake wish-magical-pop"
            role="status"
            initial={reducedMotion ? { opacity: 0 } : { scale: 0.45, rotate: -6, opacity: 0, y: 24 }}
            animate={{ scale: 1, rotate: 0, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 210, damping: 14 }}
          >
            {!reducedMotion &&
              MAGIC_SPARKLES.map((s, idx) => (
                <motion.span
                  key={idx}
                  className="magic-pop-sparkle"
                  style={{ top: s.top, bottom: s.bottom, left: s.left, right: s.right }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.35, 1], opacity: [0, 1, 0.9], y: [0, -10, -4] }}
                  transition={{ delay: s.delay, duration: 0.9 }}
                  aria-hidden="true"
                >
                  {s.char}
                </motion.span>
              ))}

            <span className="wish-keepsake-badge">✨ Magical Wish Cast! ✨</span>
            <h3>A Wish From {f.name}</h3>
            <blockquote className="wish-quote">“{f.message}”</blockquote>
            <p className="magic-wish-sub">
              Your love and blessings are now twinkling in Alin &amp; Allwyn’s engagement keepsake!
            </p>
            <button type="button" className="btn" onClick={resetWish}>
              <Wand2 size={16} aria-hidden="true" /> Send Another Wish
            </button>
          </motion.div>
        ) : (
          <form className="wish-form" onSubmit={send} noValidate>
            <div className="wish-badges" role="group" aria-label="Quick blessing badges">
              {WISH_BADGES.map((b) => (
                <button
                  type="button"
                  key={b}
                  className={`wish-badge-btn ${f.message.includes(b) ? 'is-picked' : ''}`}
                  onClick={() => addBadge(b)}
                >
                  {b}
                </button>
              ))}
            </div>

            <label>
              Your name
              <input name="name" value={f.name} onChange={set} maxLength="60" placeholder="Enter your name" />
            </label>

            <label>
              Write your magical wish
              <textarea
                name="message"
                value={f.message}
                onChange={set}
                maxLength="400"
                rows="3"
                placeholder="Write a heartfelt wish for Alin & Allwyn or tap a badge above..."
              />
            </label>

            {error && <p role="alert">{error}</p>}
            <button className="btn" disabled={status === 'sending'}>
              <Wand2 size={16} aria-hidden="true" />
              {status === 'sending' ? 'Casting Wish…' : 'Cast Magical Wish ✨'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
