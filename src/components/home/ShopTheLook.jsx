import { useRef, useState } from 'react'
import { productById } from '../../data/products'
import { formatPrice } from '../../lib/format'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo, photoSet } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { ArrowIcon, PlusIcon } from '../ui/Icons'
import RevealText from '../ui/RevealText'
import TLink from '../ui/TLink'

const look = '1487222477894-8943e31ef7b2'

// Positions are percentages of the 4:5 crop of the look photo.
const spots = [
  { id: 'orbit-sunglasses', x: 51, y: 23.5, side: 'right' },
  { id: 'chambray-shirt', x: 43, y: 40, side: 'left' },
  { id: 'cognac-moto-jacket', x: 68, y: 66, side: 'right' },
  { id: 'meridian-watch', x: 17, y: 78, side: 'left' },
]

function ShopTheLook() {
  const [active, setActive] = useState(null)
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.spot', {
        scale: 0,
        stagger: 0.18,
        duration: 0.8,
        ease: 'back.out(2.5)',
        scrollTrigger: { trigger: '.look-image', start: 'top 50%', once: true },
      })
      gsap.from('.look-row', {
        x: 60,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.look-list', start: 'top 85%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="grid gap-10 overflow-hidden bg-sand px-4 py-20 md:px-10 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
      <div className="look-image relative mx-auto aspect-[4/5] w-full max-w-2xl self-start" onMouseLeave={() => setActive(null)}>
        <img
          src={photo(look, { w: 900, h: 1125 })}
          srcSet={photoSet(look)}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt="Man in a cognac leather jacket, chambray shirt, round sunglasses and a watch"
          loading="lazy"
          className="h-full w-full rounded-3xl object-cover"
        />
        {spots.map((spot) => {
          const product = productById[spot.id]
          const open = active === spot.id
          return (
            <div key={spot.id} className={`absolute ${open ? 'z-20' : 'z-10'}`} style={{ left: `${spot.x}%`, top: `${spot.y}%` }}>
              <div className="spot absolute -left-4 -top-4">
                <span className="hotspot-ping absolute inset-0 rounded-full bg-white/70" />
                <button
                  type="button"
                  onClick={() => setActive(open ? null : spot.id)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(spot.id)}
                  aria-expanded={open}
                  aria-label={`Show ${product.name}`}
                  className={`relative grid size-8 place-items-center rounded-full shadow-lg transition duration-300 ${open ? 'rotate-45 bg-accent text-white' : 'bg-white text-ink'}`}
                >
                  <PlusIcon className="size-4" />
                </button>
              </div>
              <div
                inert={!open}
                className={`absolute -top-10 w-44 rounded-2xl bg-paper p-3 shadow-2xl transition duration-500 ease-expo sm:w-52 ${spot.side === 'right' ? 'right-6' : 'left-6'} ${open ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'}`}
              >
                <p className="text-xs font-bold leading-snug">{product.name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-semibold">{formatPrice(product.price)}</span>
                  <TLink to={`/product/${product.id}`} className="link-line text-xs font-bold text-accent">
                    View
                  </TLink>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex flex-col justify-center">
        <p className="eyebrow mb-4 text-accent">Shop the look</p>
        <RevealText className="display text-6xl md:text-8xl">
          The <em>city</em> uniform
        </RevealText>
        <p className="mt-5 max-w-md text-muted">Four pieces, one outfit. Tap a point on the photo or pick from the list.</p>
        <ul className="look-list mt-10">
          {spots.map((spot) => {
            const product = productById[spot.id]
            return (
              <li key={spot.id} className="look-row border-t border-ink/15 last:border-b">
                <TLink
                  to={`/product/${product.id}`}
                  onPointerEnter={() => setActive(spot.id)}
                  onPointerLeave={() => setActive(null)}
                  className={`group flex items-center gap-4 py-4 transition-[padding] duration-500 ease-expo hover:px-3 ${active === spot.id ? 'px-3' : ''}`}
                >
                  <img src={photo(product.photo, { w: 120, h: 150 })} alt="" loading="lazy" className="h-20 w-16 rounded-lg object-cover" />
                  <span className="flex-1">
                    <span className="block text-sm font-bold">{product.name}</span>
                    <span className="block text-sm text-muted">{formatPrice(product.price)}</span>
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-ink/20 transition group-hover:bg-ink group-hover:text-paper">
                    <ArrowIcon className="size-4" />
                  </span>
                </TLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default ShopTheLook
