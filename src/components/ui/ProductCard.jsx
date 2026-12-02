import { useRef, useState } from 'react'
import { useStore } from '../../context/store'
import { flyToBag } from '../../lib/flyToBag'
import { formatPrice } from '../../lib/format'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo, photoSet } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { HeartIcon, PlusIcon } from './Icons'
import TLink from './TLink'

const detail = [0.5, 0.38, 1.9]

function ProductCard({ product, index = 0, sizes = '(min-width: 1024px) 25vw, 50vw' }) {
  const { addToCart, toggleWish, wishlist } = useStore()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const image = useRef(null)
  const saved = wishlist.includes(product.id)
  const single = product.sizes.length === 1

  // IntersectionObserver rather than ScrollTrigger: cards move around when filtered.
  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.set(root.current, { autoAlpha: 0, y: 60 })
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          observer.disconnect()
          gsap.to(root.current, {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            delay: (index % 4) * 0.09,
            ease: 'expo.out',
          })
        },
        { rootMargin: '0px 0px -40px 0px' },
      )
      observer.observe(root.current)
      return () => observer.disconnect()
    },
    { scope: root },
  )

  const add = (size) => {
    flyToBag(image.current)
    addToCart(product, { size })
    setOpen(false)
  }

  return (
    <article ref={root} className="group">
      <div className="relative overflow-hidden rounded-2xl bg-sand" onMouseLeave={() => setOpen(false)}>
        <TLink to={`/product/${product.id}`} className="block aspect-[4/5]" data-cursor="View">
          <img
            ref={image}
            src={photo(product.photo, { w: 600, h: 750 })}
            srcSet={photoSet(product.photo)}
            sizes={sizes}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-[1.2s] ease-expo group-hover:scale-105"
          />
          {/* Second look: a close-up that fades in on hover */}
          <img
            src={photo(product.photo, { w: 600, h: 750, focus: detail })}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition duration-700 ease-expo group-hover:scale-100 group-hover:opacity-100 [@media(hover:none)]:hidden"
          />
        </TLink>

        {product.badge && (
          <span className="eyebrow pointer-events-none absolute left-3 top-3 rounded-full bg-paper px-3 py-1.5 text-[10px]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWish(product.id)}
          aria-pressed={saved}
          aria-label={`Save ${product.name}`}
          className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:scale-110 active:scale-90 ${saved ? 'text-accent' : ''}`}
        >
          <HeartIcon filled={saved} />
        </button>

        <div
          className={`absolute inset-x-3 bottom-3 flex justify-end transition duration-500 ease-expo focus-within:translate-y-0 focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 ${open ? '' : 'translate-y-4 opacity-0'}`}
        >
          {open ? (
            <div className="w-full rounded-xl bg-paper/95 p-3 backdrop-blur">
              <p className="eyebrow mb-2 text-[10px] text-muted">Select size</p>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => add(size)}
                    className="min-w-9 flex-1 rounded-lg border border-ink/15 px-1 py-2 text-xs font-bold transition hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => (single ? add(product.sizes[0]) : setOpen(true))}
              aria-label={`Quick add ${product.name}`}
              className="flex h-11 items-center gap-2 rounded-full bg-ink px-3.5 text-xs font-bold text-paper transition-colors hover:bg-accent sm:w-full sm:justify-center"
            >
              <PlusIcon className="size-4" />
              <span className="hidden sm:inline">Quick add</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <h3 className="text-sm font-bold">
            <TLink to={`/product/${product.id}`} className="link-line">
              {product.name}
            </TLink>
          </h3>
          <div className="mt-2 flex gap-1.5">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="size-3 rounded-full ring-1 ring-ink/15"
                style={{ background: color.hex }}
              />
            ))}
          </div>
        </div>
        <p className="text-sm font-semibold tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}

export default ProductCard
