import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import Accordion from '../components/product/Accordion'
import Craft from '../components/product/Craft'
import Gallery from '../components/product/Gallery'
import Related from '../components/product/Related'
import { BagIcon, HeartIcon, MinusIcon, PlusIcon, StarIcon } from '../components/ui/Icons'
import Magnetic from '../components/ui/Magnetic'
import TLink from '../components/ui/TLink'
import { useStore } from '../context/store'
import { categories, productById } from '../data/products'
import { useIntro } from '../hooks/useIntro'
import { flyToBag } from '../lib/flyToBag'
import { formatPrice } from '../lib/format'
import { gsap, SplitText } from '../lib/gsap'
import { photo } from '../lib/media'
import { reducedMotion } from '../lib/motion'
import NotFound from './NotFound'

function ProductView({ product }) {
  const { addToCart, toggleWish, wishlist } = useStore()
  const oneSize = product.sizes.length === 1
  const [size, setSize] = useState(oneSize ? product.sizes[0] : null)
  const [color, setColor] = useState(product.colors[0].name)
  const [qty, setQty] = useState(1)
  const [missing, setMissing] = useState(false)
  const [sticky, setSticky] = useState(false)
  const root = useRef(null)
  const image = useRef(null)
  const sizePicker = useRef(null)
  const actions = useRef(null)
  const saved = wishlist.includes(product.id)
  const category = categories.find((c) => c.id === product.category)

  useEffect(() => {
    document.title = `${product.name} | ORVA`
  }, [product.name])

  // Show the compact buy bar once the main button has scrolled off the top.
  useEffect(() => {
    // The ref empties before this listener is removed when leaving the page.
    const check = () => setSticky((actions.current?.getBoundingClientRect().bottom ?? 0) < 0)
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])

  useIntro((tl) => {
    const split = SplitText.create('.p-title', { type: 'lines', mask: 'lines', linesClass: 'split-line' })
    tl.from('.g-main', { clipPath: 'inset(100% 0% 0% 0% round 24px)', duration: 1.3, ease: 'expo.inOut' }, 0)
      .from('.g-thumb', { x: -30, autoAlpha: 0, stagger: 0.08, clearProps: 'all' }, 0.7)
      .from(split.lines, { yPercent: 115, stagger: 0.1 }, 0.35)
      .from('.p-fade', { y: 30, autoAlpha: 0, stagger: 0.07, clearProps: 'all' }, 0.55)
  }, root)

  const add = () => {
    if (!size) {
      setMissing(true)
      sizePicker.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
      if (!reducedMotion) {
        gsap.fromTo(sizePicker.current, { x: -12 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.25)' })
      }
      return
    }
    flyToBag(image.current)
    addToCart(product, { size, color, qty })
  }

  return (
    <div ref={root}>
      <div className="px-4 pt-[88px] md:px-10">
        <nav aria-label="Breadcrumb" className="p-fade mb-5 flex gap-2 text-xs font-semibold text-muted">
          <TLink to="/shop" className="link-line">Shop</TLink>
          <span aria-hidden="true">/</span>
          <TLink to={`/shop?cat=${category.id}`} className="link-line">{category.label}</TLink>
          <span aria-hidden="true">/</span>
          <span className="truncate text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          {/* The max width keeps the whole sticky gallery within the screen height. */}
          <div className="w-full max-w-3xl self-start lg:sticky lg:top-[88px] lg:max-w-[min(48rem,calc((100svh-108px)*0.8+92px))] lg:justify-self-center">
            <Gallery product={product} imageRef={image} />
          </div>

          <div className="max-w-xl pb-6">
            {product.badge && (
              <p className="p-fade eyebrow mb-4 inline-block rounded-full bg-accent px-3 py-1.5 text-[10px] text-white">{product.badge}</p>
            )}
            <h1 className="p-title display text-6xl md:text-7xl">{product.name}</h1>
            <div className="p-fade mt-5 flex items-center gap-3 text-sm">
              <span className="flex text-accent" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="size-4" />
                ))}
              </span>
              <span className="font-bold">{product.rating}</span>
              <span className="text-muted">({product.reviews} reviews)</span>
            </div>
            <p className="p-fade display mt-5 text-4xl">{formatPrice(product.price)}</p>
            <p className="p-fade mt-5 leading-relaxed text-muted">{product.description}</p>

            <fieldset className="p-fade mt-8">
              <legend className="eyebrow mb-3">
                Colour: <span className="text-muted">{color}</span>
              </legend>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <label key={c.name} className="cursor-pointer">
                    <input type="radio" name="color" value={c.name} checked={color === c.name} onChange={() => setColor(c.name)} className="peer sr-only" />
                    <span className="block size-10 rounded-full ring-1 ring-ink/20 ring-offset-[3px] ring-offset-paper transition hover:scale-110 peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent" style={{ background: c.hex }} />
                    <span className="sr-only">{c.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div ref={sizePicker} className="p-fade mt-8">
              <fieldset>
                <legend className="eyebrow mb-3">Size</legend>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <label key={s} className="cursor-pointer">
                      <input
                        type="radio"
                        name="size"
                        value={s}
                        checked={size === s}
                        onChange={() => {
                          setSize(s)
                          setMissing(false)
                        }}
                        className="peer sr-only"
                      />
                      <span className={`grid h-12 min-w-14 place-items-center rounded-xl border px-4 text-sm font-bold transition hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${missing ? 'border-accent' : 'border-ink/20'}`}>
                        {s}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="mt-2 min-h-5 text-xs font-bold text-accent" role="alert">
                {missing ? 'Choose a size first.' : ''}
              </p>
            </div>

            <div ref={actions} className="p-fade mt-3 flex flex-wrap items-center gap-3">
              <div className="flex h-14 items-center rounded-full border border-ink/20">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty === 1} aria-label="Decrease quantity" className="grid size-12 place-items-center disabled:opacity-30">
                  <MinusIcon className="size-4" />
                </button>
                <span className="w-6 text-center text-sm font-bold tabular-nums" aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} disabled={qty === 10} aria-label="Increase quantity" className="grid size-12 place-items-center disabled:opacity-30">
                  <PlusIcon className="size-4" />
                </button>
              </div>
              <Magnetic strength={0.15} className="min-w-36 flex-1">
                <button type="button" onClick={add} className="btn btn-dark h-14 w-full">
                  <BagIcon className="size-4" /> Add to bag
                </button>
              </Magnetic>
              <button type="button" onClick={() => toggleWish(product.id)} aria-pressed={saved} aria-label="Save for later" className={`grid size-14 place-items-center rounded-full border border-ink/20 transition hover:border-ink active:scale-90 ${saved ? 'text-accent' : ''}`}>
                <HeartIcon filled={saved} />
              </button>
            </div>

            <div className="p-fade mt-10">
              <Accordion
                items={[
                  {
                    title: 'Details and materials',
                    body: (
                      <ul className="list-disc space-y-1 pl-5">
                        {product.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    ),
                  },
                  { title: 'Shipping and returns', body: 'Free shipping over $200. Return unworn items within 30 days for a full refund.' },
                  { title: 'Fit guide', body: oneSize ? 'This piece comes in one size.' : 'True to size. If you are between two sizes, take the larger one for a relaxed fit.' },
                ]}
              />
            </div>
          </div>
        </div>
      </div>

      <Craft />
      <Related product={product} />

      <div
        inert={!sticky}
        className={`fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center gap-3 rounded-full bg-paper/90 p-2 shadow-2xl ring-1 ring-ink/10 backdrop-blur-xl transition duration-500 ease-expo ${sticky ? 'translate-y-0' : 'translate-y-[160%]'}`}
      >
        <img src={photo(product.photo, { w: 100, h: 100 })} alt="" className="size-12 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">{product.name}</p>
          <p className="text-xs text-muted">
            {formatPrice(product.price)}
            {size ? ` · ${size}` : ''}
          </p>
        </div>
        <button type="button" onClick={add} className="btn btn-dark px-5 py-3">
          {size ? 'Add to bag' : 'Pick size'}
        </button>
      </div>
    </div>
  )
}

function Product() {
  const { id } = useParams()
  const product = productById[id]
  return product ? <ProductView key={id} product={product} /> : <NotFound />
}

export default Product
