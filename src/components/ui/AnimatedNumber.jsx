import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

// Counts smoothly from the previous value to the new one.
function AnimatedNumber({ value, format = String }) {
  const ref = useRef(null)
  const current = useRef({ n: value })

  useGSAP(
    () => {
      gsap.to(current.current, {
        n: value,
        duration: reducedMotion ? 0 : 0.7,
        ease: 'power3.out',
        onUpdate: () => {
          ref.current.textContent = format(Math.round(current.current.n))
        },
      })
    },
    { dependencies: [value] },
  )

  return (
    <>
      <span ref={ref} aria-hidden="true" suppressHydrationWarning />
      <span className="sr-only">{format(value)}</span>
    </>
  )
}

export default AnimatedNumber
