import { useEffect, useRef, useState } from 'react'
import { FREE_SHIPPING_AT, useStore } from '../../context/store'
import { productById } from '../../data/products'
import { formatPrice } from '../../lib/format'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { lockScroll, unlockScroll } from '../../lib/scroll'
import AnimatedNumber from '../ui/AnimatedNumber'
import { ArrowIcon, CloseIcon, MinusIcon, PlusIcon } from '../ui/Icons'
import TLink from '../ui/TLink'

function Line({ line }) {
  const { setQty, removeLine } = useStore()
  const ref = useRef(null)
  const product = productById[line.id]

  const remove = () => {
    if (reducedMotion) return removeLine(line.key)
    gsap.to(ref.current, {
      x: 80,
      autoAlpha: 0,
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
      duration: 0.45,
      ease: 'power3.inOut',
      onComplete: () => removeLine(line.key),
    })
  }

  return (
    <li ref={ref} className="cart-line flex gap-4 overflow-hidden border-b border-ink/10 py-5">
      <TLink to={`/product/${product.id}`} className="shrink-0">
        <img src={photo(product.photo, { w: 200, h: 250 })} alt={product.name} className="h-28 w-[90px] rounded-xl object-cover" />
      </TLink>
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{product.name}</p>
            <p className="mt-1 text-xs text-muted">
              {line.color} · {line.size}
            </p>
          </div>
          <p className="text-sm font-bold tabular-nums">{formatPrice(product.price * line.qty)}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center rounded-full border border-ink/15">
            <button type="button" onClick={() => setQty(line.key, line.qty - 1)} disabled={line.qty <= 1} aria-label="Decrease quantity" className="grid size-8 place-items-center disabled:opacity-30">
              <MinusIcon className="size-3.5" />
            </button>
            <span className="w-6 text-center text-xs font-bold tabular-nums" aria-live="polite">{line.qty}</span>
            <button type="button" onClick={() => setQty(line.key, line.qty + 1)} disabled={line.qty >= 10} aria-label="Increase quantity" className="grid size-8 place-items-center disabled:opacity-30">
              <PlusIcon className="size-3.5" />
            </button>
          </div>
          <button type="button" onClick={remove} className="link-line text-xs font-semibold text-muted">
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

function CartDrawer() {
  const { cart, count, subtotal, cartOpen, closeCart } = useStore()
  const [checkout, setCheckout] = useState(false)
  const root = useRef(null)
  const closeButton = useRef(null)
  const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal)

  if (!cartOpen && checkout) setCheckout(false)

  useEffect(() => {
    if (!cartOpen) return
    const previous = document.activeElement
    lockScroll('cart')
    const focus = setTimeout(() => closeButton.current?.focus(), 80)
    const onKey = (e) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focus)
      unlockScroll('cart')
      window.removeEventListener('keydown', onKey)
      previous?.focus?.({ preventScroll: true })
    }
  }, [cartOpen, closeCart])

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const speed = reducedMotion ? 0 : 1
      if (cartOpen) {
        gsap
          .timeline()
          .set(root.current, { visibility: 'visible' })
          .fromTo(q('.cart-backdrop'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 * speed })
          .fromTo(q('.cart-panel'), { xPercent: 105 }, { xPercent: 0, duration: 0.7 * speed, ease: 'expo.out' }, 0)
          .fromTo(q('.cart-line, .cart-extra'), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: 0.06 * speed, duration: 0.6 * speed, ease: 'expo.out' }, 0.15 * speed)
      } else {
        gsap
          .timeline({ onComplete: () => gsap.set(root.current, { visibility: 'hidden' }) })
          .to(q('.cart-panel'), { xPercent: 105, duration: 0.45 * speed, ease: 'power3.in' })
          .to(q('.cart-backdrop'), { autoAlpha: 0, duration: 0.3 * speed }, '-=0.2')
      }
    },
    { dependencies: [cartOpen] },
  )

  return (
    <div ref={root} inert={!cartOpen} className="invisible fixed inset-0 z-[70]">
      <div className="cart-backdrop absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeCart} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className="cart-panel absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper shadow-2xl sm:inset-y-3 sm:right-3 sm:rounded-3xl"
      >
        <div className="flex items-center justify-between px-6 pt-5">
          <h2 className="display text-4xl">
            Your bag <sup className="text-lg text-accent">{count}</sup>
          </h2>
          <button ref={closeButton} type="button" onClick={closeCart} aria-label="Close bag" className="grid size-11 place-items-center rounded-full border border-ink/15 transition hover:rotate-90 hover:bg-ink hover:text-paper">
            <CloseIcon />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="cart-extra mx-6 mt-4 rounded-2xl bg-sand p-4">
            <p className="text-xs font-semibold">
              {remaining ? `You are ${formatPrice(remaining)} away from free shipping.` : 'You have unlocked free shipping.'}
            </p>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full origin-left bg-accent transition-transform duration-700 ease-expo" style={{ transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_AT)})` }} />
            </div>
          </div>
        )}

        {cart.length === 0 ? (
          <div className="cart-extra flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="display text-3xl italic">Nothing in here yet.</p>
            <TLink to="/shop" className="btn btn-dark">
              Start shopping <ArrowIcon className="size-4" />
            </TLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overflow-x-hidden px-6" data-lenis-prevent>
              {cart.map((line) => (
                <Line key={line.key} line={line} />
              ))}
            </ul>
            <div className="cart-extra border-t border-ink/10 p-6">
              <div className="flex items-baseline justify-between">
                <p className="eyebrow">Subtotal</p>
                <p className="display text-4xl tabular-nums">
                  <AnimatedNumber value={subtotal} format={formatPrice} />
                </p>
              </div>
              <button type="button" onClick={() => setCheckout(true)} className="btn btn-dark mt-4 w-full">
                Checkout <ArrowIcon className="size-4" />
              </button>
              <p className="mt-3 text-center text-xs text-muted" role="status">
                {checkout ? 'This is a demo store. Checkout is not connected and nothing is charged.' : 'Taxes and shipping calculated at checkout.'}
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
