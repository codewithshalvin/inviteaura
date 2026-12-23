import { motion, useReducedMotion } from 'framer-motion'

export default function ClosingSection({ data }) {
  const reducedMotion = useReducedMotion()
  const share = () =>
    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        `You are cordially invited to the engagement of ${data.hosts} on ${data.date} at ${data.venue}. ${window.location.href}`
      )}`,
      '_blank',
      'noopener'
    )

  return (
    <>
      <section className="section-silk">
        <motion.span
          className="ornament"
          aria-hidden="true"
          initial={reducedMotion ? { scale: 1 } : { scale: 0.6, rotate: -45 }}
          whileInView={{ scale: 1.4, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          ✦
        </motion.span>
        <h2>With Love &amp; Gratitude</h2>
        <p>We look forward to celebrating our engagement with your presence and blessings.</p>
        <button type="button" className="btn" onClick={share}>
          Share on WhatsApp
        </button>
      </section>
      <footer>
        <strong className="gold-text">{data.hosts}</strong>
        <br />
        {data.date} • {data.venue}, {data.address}
        <br />
        InviteAura — Every celebration begins with an invitation.
      </footer>
    </>
  )
}
