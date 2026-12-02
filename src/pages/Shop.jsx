import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowIcon, SearchIcon } from '../components/ui/Icons'
import LazyVideo from '../components/ui/LazyVideo'
import PillTabs from '../components/ui/PillTabs'
import ProductCard from '../components/ui/ProductCard'
import { useStore } from '../context/store'
import { useTransition } from '../context/transition'
import { categories, products } from '../data/products'
import { useIntro } from '../hooks/useIntro'
import { Flip, gsap, ScrollTrigger, SplitText } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'

const headings = {
  all: { title: 'The Shop', line: 'Everything in the Winter 2026 collection.' },
  saved: { title: 'Saved', line: 'The pieces you have set aside.' },
  ...Object.fromEntries(categories.map((c) => [c.id, { title: c.label, line: c.line }])),
}

const sorters = {
  featured: () => 0,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rated: (a, b) => b.rating - a.rating,
}

function Title({ text }) {
  const root = useRef(null)
  useIntro((tl) => {
    const split = SplitText.create('h1', { type: 'chars', mask: 'chars' })
    tl.from(split.chars, { yPercent: 110, stagger: 0.04 }, 0.1)
  }, root)

  return (
    <div ref={root}>
      <h1 className="display text-[18vw] md:text-[12vw]">{text}</h1>
    </div>
  )
}

function Shop() {
  const [params, setParams] = useSearchParams()
  const { wishlist } = useStore()
  const { ready } = useTransition()
  const cat = headings[params.get('cat')] ? params.get('cat') : 'all'
  const wantsSearch = params.has('search')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [dense, setDense] = useState(true)
  const root = useRef(null)
  const grid = useRef(null)
  const search = useRef(null)
  const flip = useRef(null)

  const wanted = { cat, query: query.trim().toLowerCase(), sort, dense, saved: wishlist.join() }
  const [view, setView] = useState(wanted)
  const wantedKey = JSON.stringify(wanted)
  const viewKey = JSON.stringify(view)

  // Record where the cards are before applying new filters, so Flip can animate between.
  useLayoutEffect(() => {
    if (wantedKey === viewKey) return
    if (!reducedMotion) flip.current = Flip.getState(grid.current.children)
    // oxlint-disable-next-line react/set-state-in-effect -- the old layout must be measured first
    setView(JSON.parse(wantedKey))
  }, [wantedKey, viewKey])

  useLayoutEffect(() => {
    if (!flip.current) {
      ScrollTrigger.refresh()
      return
    }
    Flip.from(flip.current, {
      duration: 0.7,
      ease: 'power3.inOut',
      stagger: 0.015,
      absoluteOnLeave: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6, delay: 0.15 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.8, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    })
    flip.current = null
  }, [viewKey])

  useEffect(() => {
    document.title = `${headings[cat].title} | ORVA`
  }, [cat])

  useEffect(() => {
    if (ready && wantsSearch) search.current.focus({ preventScroll: true })
  }, [ready, wantsSearch])

  useIntro((tl) => {
    tl.from('.shop-banner', { clipPath: 'inset(30% 20% 30% 20% round 40px)', duration: 1.4, ease: 'expo.inOut' }, 0)
      .from('.shop-fade', { y: 30, autoAlpha: 0, stagger: 0.1 }, 0.6)
  }, root)

  const savedIds = view.saved.split(',')
  const matches = (p) => {
    const inCategory = view.cat === 'all' || (view.cat === 'saved' ? savedIds.includes(p.id) : p.category === view.cat)
    return inCategory && `${p.name} ${p.category}`.toLowerCase().includes(view.query)
  }
  const ordered = [...products].sort(sorters[view.sort])
  const total = products.filter(matches).length

  const tabs = [
    { id: 'all', label: 'All' },
    ...categories.map(({ id, label }) => ({ id, label })),
    { id: 'saved', label: `Saved (${wishlist.length})` },
  ]

  const pick = (id) => setParams(id === 'all' ? {} : { cat: id }, { replace: true })

  const reset = () => {
    setQuery('')
    pick('all')
  }

  return (
    <div ref={root} className="px-3 pb-24 pt-[84px] md:px-8">
      <div className="shop-banner relative overflow-hidden rounded-3xl text-white">
        <LazyVideo src="/media/atelier.mp4" poster="/media/atelier.jpg" className="h-[46svh] min-h-[320px]" buttonClassName="right-4 top-4" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 md:p-10">
          <Title key={cat} text={headings[cat].title} />
          <p className="shop-fade mt-3 text-sm text-white/85 md:text-base">{headings[cat].line}</p>
        </div>
      </div>

      <div className="below-header sticky z-30 mt-4">
        <div className="shop-fade flex flex-col gap-2 rounded-3xl border border-ink/10 bg-paper/85 p-2 shadow-lg shadow-ink/5 backdrop-blur-xl xl:flex-row xl:items-center xl:justify-between xl:rounded-full">
          <PillTabs tabs={tabs} active={cat} onChange={pick} label="Categories" />
          <div className="flex items-center gap-2">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-sand px-4 py-2.5 xl:w-56 xl:flex-none">
              <SearchIcon className="size-4 shrink-0 text-muted" />
              <span className="sr-only">Search products</span>
              <input
                ref={search}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="w-full min-w-0 bg-transparent text-sm font-semibold outline-none placeholder:text-muted"
              />
            </label>
            <label>
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="cursor-pointer rounded-full bg-sand px-4 py-2.5 text-sm font-bold">
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="rated">Top rated</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => setDense((d) => !d)}
              aria-label={dense ? 'Show larger images' : 'Show more products per row'}
              className="hidden size-10 shrink-0 place-items-center rounded-full bg-sand transition hover:bg-ink hover:text-paper md:grid"
            >
              <span className={`grid gap-0.5 ${dense ? 'grid-cols-2' : 'grid-cols-3'}`} aria-hidden="true">
                {Array.from({ length: dense ? 4 : 9 }, (_, i) => (
                  <span key={i} className="size-1 bg-current" />
                ))}
              </span>
            </button>
          </div>
        </div>
      </div>

      <p className="shop-fade eyebrow mb-5 mt-8 text-muted" role="status">
        {total} {total === 1 ? 'piece' : 'pieces'}
      </p>

      <ul ref={grid} className={`relative grid gap-x-3 gap-y-10 md:gap-x-5 ${view.dense ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {products.map((product) => {
          const rank = ordered.indexOf(product)
          return (
            <li key={product.id} data-flip-id={product.id} style={{ order: rank, display: matches(product) ? undefined : 'none' }}>
              <ProductCard product={product} index={rank} sizes={view.dense ? '(min-width: 1024px) 25vw, 50vw' : '(min-width: 640px) 50vw, 100vw'} />
            </li>
          )
        })}
      </ul>

      {total === 0 && (
        <div className="flex flex-col items-center gap-6 py-24 text-center">
          <p className="display text-4xl italic md:text-5xl">
            {view.cat === 'saved' && !view.query ? 'Tap a heart to save a piece.' : 'Nothing matches that.'}
          </p>
          <button type="button" onClick={reset} className="btn btn-dark">
            See everything <ArrowIcon className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}

export default Shop
