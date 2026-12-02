import { useRef } from 'react'
import { categories, products } from '../../data/products'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo, photoSet } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { ArrowIcon } from '../ui/Icons'
import RevealText from '../ui/RevealText'
import TLink from '../ui/TLink'

// On wide screens the section pins and vertical scrolling drives a horizontal gallery.
function Categories() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.current.scrollWidth - document.documentElement.clientWidth
        const slide = gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        gsap.utils.toArray('.cat-image').forEach((image) => {
          gsap.fromTo(
            image,
            { xPercent: -9 },
            {
              xPercent: 9,
              ease: 'none',
              scrollTrigger: {
                trigger: image.closest('.cat-card'),
                containerAnimation: slide,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
        })
        gsap.to('.cat-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={`relative overflow-hidden ${reducedMotion ? 'lg:overflow-x-auto' : ''}`}>
      <div ref={track} className="grid gap-4 px-5 py-20 sm:grid-cols-2 lg:flex lg:h-svh lg:min-h-[620px] lg:w-max lg:items-center lg:gap-8 lg:px-10 lg:py-0">
        <div className="sm:col-span-2 lg:w-[28vw] lg:shrink-0">
          <p className="eyebrow mb-5 text-accent">Departments</p>
          <RevealText className="display text-6xl md:text-8xl">
            Find your <em>side</em> of the wardrobe
          </RevealText>
          <p className="mt-6 hidden items-center gap-3 text-sm font-semibold text-muted lg:flex">
            Keep scrolling <ArrowIcon className="size-4" />
          </p>
        </div>

        {categories.map((cat, i) => (
          <TLink
            key={cat.id}
            to={`/shop?cat=${cat.id}`}
            data-cursor="Shop"
            className={`cat-card group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-sand lg:w-[34vw] lg:shrink-0 ${i % 2 ? 'lg:mt-20 lg:h-[68vh]' : 'lg:mb-12 lg:h-[76vh]'} lg:aspect-auto`}
          >
            <div className="cat-image absolute -inset-x-[12%] inset-y-0">
              <img
                src={photo(cat.photo, { w: 900, h: 1125 })}
                srcSet={photoSet(cat.photo)}
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="eyebrow absolute left-5 top-5 rounded-full bg-paper px-3 py-1.5 text-[10px]">
              {products.filter((p) => p.category === cat.id).length} pieces
            </span>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
              <div>
                <h3 className="display text-5xl md:text-7xl">{cat.label}</h3>
                <p className="mt-1 text-sm text-white/80">{cat.line}</p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-ink transition duration-500 ease-expo group-hover:-rotate-45 group-hover:bg-accent group-hover:text-white">
                <ArrowIcon />
              </span>
            </div>
          </TLink>
        ))}
        <div className="hidden w-px lg:block" />
      </div>
      <div className="absolute inset-x-10 bottom-5 hidden h-px bg-ink/15 lg:block">
        <div className="cat-progress h-full origin-left scale-x-0 bg-ink" />
      </div>
    </section>
  )
}

export default Categories
