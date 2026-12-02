import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo, photoSet } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { ArrowIcon } from '../ui/Icons'

// The full shot plus two close-ups cut from the same photo.
const views = [
  { label: 'Full view', focus: undefined },
  { label: 'Upper detail', focus: [0.5, 0.35, 1.8] },
  { label: 'Lower detail', focus: [0.5, 0.65, 2.1] },
]

function Gallery({ product, imageRef }) {
  const [{ active, previous }, setState] = useState({ active: 0, previous: 0 })
  const [zoom, setZoom] = useState(null)
  const root = useRef(null)

  const show = (next) => {
    const index = (next + views.length) % views.length
    if (index !== active) setState({ active: index, previous: active })
  }

  useGSAP(
    () => {
      if (reducedMotion || active === previous) return
      const layer = root.current.querySelector(`[data-layer="${active}"]`)
      gsap.fromTo(layer, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' })
      gsap.fromTo(layer.querySelector('img'), { scale: 1.3 }, { scale: 1, duration: 1.1, ease: 'expo.out', clearProps: 'transform' })
    },
    { dependencies: [active], scope: root },
  )

  const track = (event) => {
    if (event.pointerType !== 'mouse') return
    const r = event.currentTarget.getBoundingClientRect()
    setZoom(`${((event.clientX - r.left) / r.width) * 100}% ${((event.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div ref={root} className="flex flex-col-reverse gap-3 md:flex-row">
      <div className="flex gap-3 md:flex-col">
        {views.map((view, i) => (
          <button
            key={view.label}
            type="button"
            onClick={() => show(i)}
            aria-label={view.label}
            aria-pressed={active === i}
            className={`g-thumb w-20 overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-paper transition ${active === i ? 'ring-ink' : 'opacity-60 ring-transparent hover:opacity-100'}`}
          >
            <img src={photo(product.photo, { w: 160, h: 200, focus: view.focus })} alt="" className="aspect-[4/5] w-full object-cover" />
          </button>
        ))}
      </div>

      <div className="g-main relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl bg-sand">
        <div
          className="absolute inset-0 [@media(hover:hover)]:cursor-zoom-in"
          onPointerMove={track}
          onPointerLeave={() => setZoom(null)}
        >
          <div
            className="relative h-full w-full transition-transform duration-500 ease-expo"
            style={{ transform: zoom ? 'scale(2)' : 'scale(1)', transformOrigin: zoom ?? undefined }}
          >
            {views.map((view, i) => (
              <div
                key={view.label}
                data-layer={i}
                className="absolute inset-0 overflow-hidden"
                style={{ zIndex: i === active ? 2 : i === previous ? 1 : 0, visibility: i === active || i === previous ? 'visible' : 'hidden' }}
              >
                <img
                  ref={i === active ? imageRef : undefined}
                  src={photo(product.photo, { w: 1000, h: 1250, focus: view.focus })}
                  srcSet={photoSet(product.photo, { focus: view.focus })}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  alt={i === active ? `${product.name}, ${view.label.toLowerCase()}` : ''}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 right-4 z-10 flex gap-2">
          <button type="button" onClick={() => show(active - 1)} aria-label="Previous image" className="grid size-11 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:bg-ink hover:text-paper">
            <ArrowIcon className="size-4 rotate-180" />
          </button>
          <button type="button" onClick={() => show(active + 1)} aria-label="Next image" className="grid size-11 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:bg-ink hover:text-paper">
            <ArrowIcon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Gallery
