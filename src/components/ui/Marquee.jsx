import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

// Endless ticker that speeds up, skews and changes direction with scrolling.
function Marquee({ items, className = '', itemClassName = '', speed = 28 }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const track = ref.current.firstElementChild
      const loop = gsap.to(track, { xPercent: -50, duration: speed, ease: 'none', repeat: -1 })
      // Start deep into the loop so it can also run backwards.
      loop.totalTime(speed * 100)
      const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3' })

      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity()
          const boost = Math.min(Math.abs(velocity) / 300, 6)
          gsap.killTweensOf(loop)
          loop.timeScale(self.direction * (1 + boost))
          gsap.to(loop, { timeScale: self.direction, duration: 1.2 })
          skew(gsap.utils.clamp(-8, 8, velocity / -250))
          gsap.delayedCall(0.2, () => skew(0))
        },
      })
    },
    { scope: ref },
  )

  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((text, i) => (
        <li
          key={i}
          aria-hidden={i >= items.length || undefined}
          className={`flex items-center gap-8 pr-8 md:gap-14 md:pr-14 ${itemClassName}`}
        >
          <span className="whitespace-nowrap">{text}</span>
          <span className="text-accent" aria-hidden="true">✺</span>
        </li>
      ))}
    </ul>
  )

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

export default Marquee
