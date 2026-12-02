import { useRef } from 'react'
import { useStore } from '../../context/store'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

function Toast() {
  const { toast, openCart } = useStore()
  const ref = useRef(null)

  useGSAP(
    () => {
      if (!toast || reducedMotion) return
      gsap.fromTo(ref.current, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'expo.out' })
    },
    { dependencies: [toast?.stamp] },
  )

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
      {toast && (
        <div ref={ref} className="pointer-events-auto flex max-w-full items-center gap-4 rounded-full bg-ink py-3 pl-5 pr-3 text-sm font-semibold text-paper shadow-2xl">
          <span className="size-2 shrink-0 rounded-full bg-accent" />
          <span className="truncate">{toast.message}</span>
          {toast.action === 'bag' ? (
            <button type="button" onClick={openCart} className="shrink-0 rounded-full bg-paper px-4 py-1.5 text-xs font-bold text-ink hover:bg-accent hover:text-white">
              View bag
            </button>
          ) : (
            <span className="w-1" />
          )}
        </div>
      )}
    </div>
  )
}

export default Toast
