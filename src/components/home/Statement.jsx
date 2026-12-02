import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'

const parts = [
  'We make fewer things,',
  { image: '1558769132-cb1aea458c5e' },
  'and we make them properly. Clothes that earn their place,',
  { image: '1591047139829-d91aecb6caea' },
  'wear in instead of out,',
  { image: '1608256246200-53e635b5b65f' },
  'and still look right long after the season has gone.',
]

const tokens = parts.flatMap((part) => (typeof part === 'string' ? part.split(' ') : [part]))

// Words light up one by one as you scroll through the paragraph.
function Statement() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.fromTo(
        '.token',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 55%', scrub: true },
        },
      )
      gsap.utils.toArray('.token-image').forEach((el) => {
        gsap.from(el, {
          scale: 0,
          rotate: -25,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 55%', scrub: 1 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section className="px-5 py-24 md:px-10 md:py-40">
      <p className="eyebrow mb-8 text-center text-accent">Our point of view</p>
      <p ref={root} className="display mx-auto max-w-6xl text-center text-[2.7rem] leading-[1.08] md:text-7xl md:leading-[1.08]">
        {tokens.map((token, i) =>
          typeof token === 'string' ? (
            <span key={i}>
              <span className="token">{token}</span>{' '}
            </span>
          ) : (
            <span key={i}>
              <span className="token-image inline-block h-[0.8em] w-[1.6em] overflow-hidden rounded-full align-middle">
                <img src={photo(token.image, { w: 240, h: 120 })} alt="" loading="lazy" className="h-full w-full object-cover" />
              </span>{' '}
            </span>
          ),
        )}
      </p>
    </section>
  )
}

export default Statement
