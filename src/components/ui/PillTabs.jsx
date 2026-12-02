import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'

// Filter buttons with a highlight that glides to the active one.
function PillTabs({ tabs, active, onChange, label }) {
  const root = useRef(null)
  const pill = useRef(null)
  const placed = useRef(false)

  useGSAP(
    () => {
      const place = (duration) => {
        const button = root.current.querySelector('[aria-pressed="true"]')
        if (!button) return gsap.set(pill.current, { autoAlpha: 0 })
        gsap.to(pill.current, {
          x: button.offsetLeft,
          width: button.offsetWidth,
          autoAlpha: 1,
          duration,
          ease: 'expo.out',
          overwrite: true,
        })
        root.current.scrollTo({
          left: button.offsetLeft - (root.current.clientWidth - button.offsetWidth) / 2,
          behavior: 'smooth',
        })
      }
      place(placed.current ? 0.6 : 0)
      placed.current = true
      const observer = new ResizeObserver(() => place(0))
      observer.observe(root.current.lastElementChild)
      return () => observer.disconnect()
    },
    { dependencies: [active, tabs.map((t) => t.label).join()], scope: root },
  )

  return (
    <div ref={root} role="group" aria-label={label} className="no-scrollbar relative flex max-w-full gap-1 overflow-x-auto">
      <span ref={pill} aria-hidden="true" className="invisible absolute inset-y-0 left-0 rounded-full bg-ink" />
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={`relative shrink-0 rounded-full px-5 py-2.5 text-[13px] font-bold transition-colors duration-300 ${active === tab.id ? 'text-paper' : 'text-ink hover:text-accent'}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default PillTabs
