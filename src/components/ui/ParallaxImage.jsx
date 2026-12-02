import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { photo, photoSet } from '../../lib/media'

// Image that wipes into view, then drifts slowly while the page scrolls.
function ParallaxImage({ id, alt, ratio = 1.25, sizes = '100vw', className = '', amount = 8 }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const q = gsap.utils.selector(ref)
      gsap
        .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
        .from(ref.current, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
        .from(q('img'), { scale: 1.4, duration: 1.8, ease: 'expo.out' }, 0.2)
      gsap.fromTo(
        q('.drift'),
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={`overflow-hidden bg-sand ${className}`} style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
      <div className="drift h-full w-full scale-[1.18]">
        <img
          src={photo(id, { w: 900, h: Math.round(900 * ratio) })}
          srcSet={photoSet(id, { ratio })}
          sizes={sizes}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  )
}

export default ParallaxImage
