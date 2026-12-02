import { useRef } from 'react'
import { products } from '../../data/products'
import { ArrowIcon } from '../ui/Icons'
import ProductCard from '../ui/ProductCard'
import RevealText from '../ui/RevealText'

// Horizontally scrolling row: swipe on touch, drag or use arrows with a mouse.
function Related({ product }) {
  const rail = useRef(null)
  const drag = useRef(null)
  const list = [...products]
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 8)

  const step = (direction) =>
    rail.current.scrollBy({ left: direction * rail.current.clientWidth * 0.7, behavior: 'smooth' })

  const down = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false }
  }
  const move = (e) => {
    const d = drag.current
    if (!d || !(e.buttons & 1)) return
    const delta = e.clientX - d.x
    if (Math.abs(delta) > 6) {
      d.moved = true
      rail.current.style.scrollSnapType = 'none'
    }
    if (d.moved) rail.current.scrollLeft = d.left - delta
  }
  const up = () => {
    if (rail.current) rail.current.style.scrollSnapType = ''
  }
  // A drag should not count as a click on the card underneath.
  const click = (e) => {
    if (drag.current?.moved) {
      e.preventDefault()
      e.stopPropagation()
    }
    drag.current = null
  }

  return (
    <section className="py-16 md:py-24">
      <div className="mb-10 flex items-end justify-between gap-4 px-4 md:px-10">
        <RevealText className="display text-5xl md:text-7xl">
          You may <em>also like</em>
        </RevealText>
        <div className="flex gap-2">
          {[-1, 1].map((direction) => (
            <button key={direction} type="button" onClick={() => step(direction)} aria-label={direction < 0 ? 'Scroll left' : 'Scroll right'} className="grid size-12 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper">
              <ArrowIcon className={`size-4 ${direction < 0 ? 'rotate-180' : ''}`} />
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={rail}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        onClickCapture={click}
        onDragStart={(e) => e.preventDefault()}
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 md:scroll-px-10 md:gap-5 md:px-10"
      >
        {list.map((item, i) => (
          <li key={item.id} className="w-[70vw] shrink-0 snap-start sm:w-[40vw] lg:w-[23vw]">
            <ProductCard product={item} index={i} sizes="(min-width: 1024px) 23vw, 70vw" />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Related
