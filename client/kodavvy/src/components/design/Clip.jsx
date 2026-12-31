import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

// A looping video that plays only while it is on screen, with its own controls.
export default function Clip({ src, label, sound = false, fallback }) {
  const ref = useRef(null)
  const held = useRef(false)
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    if (reduce) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause()
        else if (!held.current) v.play().catch(() => {})
      },
      { threshold: 0.4 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])

  if (failed) return <img src={fallback} alt={label} className="absolute inset-0 h-full w-full object-cover" />

  const toggle = () => {
    const v = ref.current
    held.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  return (
    <>
      <video
        ref={ref} src={src} aria-label={label} muted={muted} loop playsInline preload="metadata" draggable={false}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute bottom-2 right-2 z-10 flex gap-1.5">
        {sound && (
          <button type="button" className="ds-clipbtn" onClick={() => setMuted(!muted)} aria-label={muted ? `Turn sound on: ${label}` : `Turn sound off: ${label}`}>
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        )}
        <button type="button" className="ds-clipbtn" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'}: ${label}`}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </>
  )
}
