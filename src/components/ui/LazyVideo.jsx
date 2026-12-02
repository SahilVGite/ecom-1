import { useEffect, useRef, useState } from 'react'
import { reducedMotion } from '../../lib/motion'
import { PauseIcon, PlayIcon } from './Icons'

// Muted looping video that only plays while visible, with a pause control.
function LazyVideo({ src, poster, className = '', videoClassName = '', buttonClassName = 'bottom-5 right-5' }) {
  const video = useRef(null)
  const [paused, setPaused] = useState(reducedMotion)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(video.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const el = video.current
    el.muted = true
    if (visible && !paused) el.play().catch(() => {})
    else el.pause()
  }, [visible, paused])

  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className={`h-full w-full object-cover ${videoClassName}`}
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play video' : 'Pause video'}
        className={`absolute z-20 grid size-11 place-items-center rounded-full border border-white/40 text-white backdrop-blur-md transition hover:bg-white hover:text-ink ${buttonClassName}`}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>
    </div>
  )
}

export default LazyVideo
