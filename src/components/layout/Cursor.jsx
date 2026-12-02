import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { finePointer, reducedMotion } from '../../lib/motion'

// A trailing ring that grows into a labelled disc over elements with data-cursor.
function Cursor() {
  const ring = useRef(null)
  const label = useRef(null)
  const enabled = finePointer && !reducedMotion

  useGSAP(() => {
    if (!enabled) return
    const el = ring.current
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0, width: 34, height: 34 })
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })
    let state = ''

    const update = (target) => {
      const labelled = target.closest?.('[data-cursor]')
      const text = labelled?.dataset.cursor ?? ''
      const clickable = !text && Boolean(target.closest?.('a, button, input, select, label'))
      const next = text || (clickable ? '*' : '')
      if (next === state) return
      state = next
      label.current.textContent = text
      const size = text ? 84 : clickable ? 54 : 34
      gsap.to(el, {
        width: size,
        height: size,
        backgroundColor: text ? 'rgba(232,80,42,0.95)' : 'rgba(232,80,42,0)',
        borderColor: text ? 'rgba(232,80,42,1)' : clickable ? 'rgba(232,80,42,1)' : 'rgba(160,150,140,0.7)',
        duration: 0.35,
        ease: 'power3.out',
      })
    }

    const move = (e) => {
      x(e.clientX)
      y(e.clientY)
      gsap.set(el, { autoAlpha: 1 })
      update(e.target)
    }
    const hide = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 })

    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
    }
  })

  if (!enabled) return null

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none invisible fixed left-0 top-0 z-[110] grid place-items-center rounded-full border"
      style={{ borderColor: 'rgba(160,150,140,0.7)' }}
    >
      <span ref={label} className="eyebrow text-white" />
    </div>
  )
}

export default Cursor
