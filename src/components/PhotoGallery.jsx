import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function PhotoGallery({ data: { gallery, story } }) {
  const [i, setI] = useState(null)
  const reducedMotion = useReducedMotion()
  const move = (d) => setI((n) => (n + d + gallery.length) % gallery.length)

  useEffect(() => {
    if (i === null) return
    const key = (e) => {
      if (e.key === 'Escape') setI(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [i])

  return (
    <section id="gallery" className="section-cobalt">
      <h2>Our Story</h2>
      <p>{story}</p>
      <div className="gallery">
        {gallery.map((item, n) => {
          const src = typeof item === 'string' ? item : item.src
          const caption = typeof item === 'string' ? `Engagement moment ${n + 1}` : item.caption
          return (
            <motion.button
              type="button"
              key={src}
              onClick={() => setI(n)}
              aria-label={`View ${caption}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: reducedMotion ? 0 : n * 0.1, duration: 0.6 }}
            >
              <img src={src} alt={caption} loading="lazy" />
              <span className="gallery-caption">{caption}</span>
            </motion.button>
          )
        })}
      </div>
      {i !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview">
          <img
            src={typeof gallery[i] === 'string' ? gallery[i] : gallery[i].src}
            alt={typeof gallery[i] === 'string' ? `Engagement moment ${i + 1}` : gallery[i].caption}
          />
          <button type="button" className="close" autoFocus onClick={() => setI(null)} aria-label="Close">
            <X />
          </button>
          <button type="button" className="prev" onClick={() => move(-1)} aria-label="Previous photo">
            <ChevronLeft />
          </button>
          <button type="button" className="next" onClick={() => move(1)} aria-label="Next photo">
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  )
}
