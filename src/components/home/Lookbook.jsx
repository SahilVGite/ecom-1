import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import ParallaxImage from '../ui/ParallaxImage'
import RevealText from '../ui/RevealText'
import TLink from '../ui/TLink'

const shots = [
  { id: '1529139574466-a303027c1d8b', title: 'Open sky', to: '/shop?cat=women', ratio: 1.4, speed: 0, offset: '' },
  { id: '1539109136881-3be0616acf4b', title: 'Piazza blues', to: '/shop?cat=accessories', ratio: 1.55, speed: -120, offset: 'md:mt-40' },
  { id: '1485968579580-b6d095142e6e', title: 'Downtown check', to: '/product/atlas-wrap-coat', ratio: 1.4, speed: -50, offset: 'md:mt-16' },
]

// Columns scroll at different speeds.
function Lookbook() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.look-column').forEach((column) => {
          gsap.to(column, {
            y: Number(column.dataset.speed),
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
          })
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="px-4 py-24 md:px-10 md:py-36">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <RevealText className="display text-6xl md:text-8xl">
          The <em>lookbook</em>
        </RevealText>
        <p className="max-w-sm text-muted">Street notes from the season: how the collection looks once it leaves the studio.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3 md:gap-8">
        {shots.map((shot) => (
          <div key={shot.id} data-speed={shot.speed} className={`look-column ${shot.offset}`}>
            <TLink to={shot.to} data-cursor="Explore" className="group block">
              <ParallaxImage id={shot.id} alt={shot.title} ratio={shot.ratio} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[5/7] rounded-3xl" />
              <p className="mt-4 flex items-center justify-between">
                <span className="display text-3xl italic">{shot.title}</span>
                <span className="eyebrow link-line">See pieces</span>
              </p>
            </TLink>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Lookbook
