import { useRef, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import data from './data/invitation.js'
import StageBackdrop from './components/StageBackdrop.jsx'
import OpeningEnvelope from './components/OpeningEnvelope.jsx'
import HeroInvitation from './components/HeroInvitation.jsx'
import EventDetails from './components/EventDetails.jsx'
import Countdown from './components/Countdown.jsx'
import PhotoGallery from './components/PhotoGallery.jsx'
import EventTimeline from './components/EventTimeline.jsx'
import VenueSection from './components/VenueSection.jsx'
import RSVPForm from './components/RSVPForm.jsx'
import ClosingSection from './components/ClosingSection.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import SectionTransition from './components/SectionTransition.jsx'

export default function App() {
  const [open, setOpen] = useState(false)
  const music = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 })

  return (
    <MotionConfig reducedMotion="user">
      <StageBackdrop />
      {!open && <OpeningEnvelope data={data} onStart={() => music.current.play()} onOpened={() => setOpen(true)} />}
      <MusicPlayer ref={music} />
      {open && (
        <div className="app-shell">
          <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
          <nav>
            {[
              ['details', 'Details'],
              ['gallery', 'Story'],
              ['schedule', 'Schedule'],
              ['venue', 'Venue'],
              ['wish', 'Wish Card'],
            ].map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
          <main>
            <SectionTransition showBouquets={false}><HeroInvitation data={data} /></SectionTransition>
            <SectionTransition><EventDetails data={data} /></SectionTransition>
            <SectionTransition><Countdown start={data.start} /></SectionTransition>
            <SectionTransition><PhotoGallery data={data} /></SectionTransition>
            <SectionTransition><EventTimeline items={data.schedule} /></SectionTransition>
            <SectionTransition><VenueSection data={data} /></SectionTransition>
            <SectionTransition><RSVPForm slug={data.slug} /></SectionTransition>
            <SectionTransition><ClosingSection data={data} /></SectionTransition>
          </main>
        </div>
      )}
    </MotionConfig>
  )
}
