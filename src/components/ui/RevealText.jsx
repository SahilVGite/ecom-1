import { useRef } from 'react'
import { gsap, SplitText, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'

// Heading whose lines slide up from behind a mask when scrolled into view.
function RevealText({ as: Tag = 'h2', className = '', delay = 0, children }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.2,
            delay,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
          }),
      })
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

export default RevealText
