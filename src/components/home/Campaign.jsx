import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { ArrowIcon } from '../ui/Icons'
import LazyVideo from '../ui/LazyVideo'
import Magnetic from '../ui/Magnetic'
import TLink from '../ui/TLink'

// A small video window that grows to full screen while the section is pinned.
function Campaign() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      const narrow = window.innerWidth < 768
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=160%', pin: true, scrub: 1 },
        })
        .fromTo(
          '.campaign-window',
          { clipPath: narrow ? 'inset(32% 14% 32% 14% round 24px)' : 'inset(26% 34% 26% 34% round 32px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1 },
          0,
        )
        .fromTo('.campaign-zoom', { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .to('.campaign-top', { xPercent: -120, duration: 0.8, ease: 'power1.in' }, 0)
        .to('.campaign-bottom', { xPercent: 120, duration: 0.8, ease: 'power1.in' }, 0)
        .fromTo('.campaign-shade', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.75)
        .fromTo('.campaign-copy', { y: 80, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35 }, 0.85)
        .to({}, { duration: 0.25 })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-svh min-h-[560px] overflow-hidden bg-paper">
      <div className="campaign-window absolute inset-0">
        <div className="campaign-zoom h-full w-full">
          <LazyVideo src="/media/studio.mp4" poster="/media/studio.jpg" className="h-full w-full" buttonClassName="bottom-24 right-5 md:right-10" />
        </div>
      </div>
      <div className={`campaign-shade pointer-events-none absolute inset-0 bg-black/45 ${reducedMotion ? '' : 'opacity-0'}`} />

      {/* Difference blending keeps the words legible over both the page and the film. */}
      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-[9vh] text-white mix-blend-difference" aria-hidden="true">
          <p className="campaign-top display w-full text-center text-[19vw] md:text-[12vw]">Behind</p>
          <p className="campaign-bottom display w-full text-center text-[19vw] italic md:text-[12vw]">the lens</p>
        </div>
      )}

      <div className="campaign-copy absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">
        <p className="eyebrow mb-5">The campaign film</p>
        <h2 className="display max-w-4xl text-5xl md:text-8xl">
          Shot in one take. <em>Worn for years.</em>
        </h2>
        <Magnetic className="mt-9">
          <TLink to="/shop" className="btn btn-light">
            Shop the campaign <ArrowIcon className="size-4" />
          </TLink>
        </Magnetic>
      </div>
    </section>
  )
}

export default Campaign
