import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
const NOTES = [261.6, 329.6, 392, 493.9, 440, 392, 329.6, 293.7]

// A soft synthesised melody, so no audio file is needed
export default forwardRef(function MusicPlayer(_, ref) {
  const [on, setOn] = useState(false)
  const audio = useRef({})
  const stop = () => { clearInterval(audio.current.timer); audio.current.ctx?.close(); audio.current = {}; setOn(false) }
  const play = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx || audio.current.ctx) return
    const ctx = new Ctx(); let i = 0
    const note = () => {
      const o = ctx.createOscillator(), g = ctx.createGain()
      o.frequency.value = NOTES[i++ % NOTES.length]
      g.gain.setValueAtTime(0.0001, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + 0.05)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.8)
      o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 2)
    }
    note(); audio.current = { ctx, timer: setInterval(note, 700) }; setOn(true)
  }
  useImperativeHandle(ref, () => ({ play }))
  useEffect(() => stop, [])
  return <button className="music" onClick={on ? stop : play} aria-label={on ? 'Mute music' : 'Play music'}>{on ? <Volume2 /> : <VolumeX />}</button>
})
