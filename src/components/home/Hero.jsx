import { useRef } from 'react'
import { productById } from '../../data/products'
import { useIntro } from '../../hooks/useIntro'
import { formatPrice } from '../../lib/format'
import { gsap, SplitText, useGSAP } from '../../lib/gsap'
import { photo } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { ArrowIcon } from '../ui/Icons'
import LazyVideo from '../ui/LazyVideo'
import Magnetic from '../ui/Magnetic'
import TLink from '../ui/TLink'

function Hero() {
  const root = useRef(null)
  const spotlight = productById['atlas-wrap-coat']

  useIntro((tl) => {
    const split = SplitText.create('.hero-title', { type: 'lines,chars', mask: 'lines', linesClass: 'split-line' })
    tl.from('.hero-media', { scale: 1.35, duration: 2.2 }, 0)
      .from(split.chars, { yPercent: 120, rotate: 6, stagger: 0.025 }, 0.1)
      .from('.hero-fade', { y: 30, autoAlpha: 0, stagger: 0.1 }, 0.6)
  }, root)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
        .fromTo('.hero-frame', { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(8% 5% 0% 5% round 40px)' }, 0)
        .to('.hero-parallax', { yPercent: 18 }, 0)
        .to('.hero-content', { y: -140, autoAlpha: 0 }, 0)
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative h-svh min-h-[620px] overflow-hidden text-white">
      <div className="hero-frame absolute inset-0 overflow-hidden">
        <div className="hero-parallax h-full w-full">
          <div className="hero-media h-full w-full">
            <LazyVideo
              src="/media/hero.mp4"
              poster="/media/hero.jpg"
              className="h-full w-full"
              videoClassName="object-[72%_center]"
              buttonClassName="right-4 top-24 md:right-8"
            />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/35" />
      </div>

      <div className="hero-content pointer-events-none relative flex h-full flex-col justify-end px-5 pb-10 md:px-10 md:pb-14">
        <p className="hero-fade eyebrow mb-5">Winter 2026 Collection</p>
        <h1 className="hero-title display text-[17vw] md:text-[11vw]">
          Dressed for
          <br />
          <em>the in-between</em>
        </h1>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-md">
            <p className="hero-fade text-base text-white/85 md:text-lg">
              Considered pieces for cold mornings, warm rooms and everything between them.
            </p>
            <div className="hero-fade pointer-events-auto mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <TLink to="/shop?cat=women" className="btn btn-light">
                  Shop women <ArrowIcon className="size-4" />
                </TLink>
              </Magnetic>
              <Magnetic>
                <TLink to="/shop?cat=men" className="btn btn-glass">
                  Shop men
                </TLink>
              </Magnetic>
            </div>
          </div>

          <div className="hero-fade pointer-events-auto hidden lg:block">
            <TLink to={`/product/${spotlight.id}`} data-cursor="View" className="float group flex w-72 items-center gap-4 rounded-2xl border border-white/25 bg-white/10 p-3 backdrop-blur-xl">
              <img src={photo(spotlight.photo, { w: 160, h: 200 })} alt="" className="h-24 w-[76px] rounded-xl object-cover" />
              <span>
                <span className="eyebrow text-[10px] text-white/70">Just landed</span>
                <span className="mt-1 block text-sm font-bold">{spotlight.name}</span>
                <span className="mt-1 block text-sm">{formatPrice(spotlight.price)}</span>
              </span>
            </TLink>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
