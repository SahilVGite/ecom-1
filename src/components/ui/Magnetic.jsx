import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { finePointer, reducedMotion } from '../../lib/motion'

// Pulls its child gently toward the pointer.
function Magnetic({ children, strength = 0.3, className = '' }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!finePointer || reducedMotion) return
      const x = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
      const y = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'elastic.out(1, 0.4)' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        const dx = e.clientX - (r.left - gsap.getProperty(el, 'x') + r.width / 2)
        const dy = e.clientY - (r.top - gsap.getProperty(el, 'y') + r.height / 2)
        x(dx * strength)
        y(dy * strength)
      }
      const leave = () => {
        x(0)
        y(0)
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  )
}

export default Magnetic
