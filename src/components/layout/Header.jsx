import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { useStore } from '../../context/store'
import { categories } from '../../data/products'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { lockScroll, unlockScroll } from '../../lib/scroll'
import { BagIcon, HeartIcon, SearchIcon } from '../ui/Icons'
import Roll from '../ui/Roll'
import TLink from '../ui/TLink'

const links = [
  { to: '/shop', label: 'Shop all' },
  ...categories.map((c) => ({ to: `/shop?cat=${c.id}`, label: c.label })),
]

function Header() {
  const { count, wishlist, openCart } = useStore()
  const location = useLocation()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menu, setMenu] = useState(false)
  const [menuKey, setMenuKey] = useState(location.key)
  const overlay = useRef(null)
  const badge = useRef(null)

  // Close the mobile menu whenever the route changes.
  if (menuKey !== location.key) {
    setMenuKey(location.key)
    setMenu(false)
  }

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240)
        last = y
      }
    }
    const show = () => setHidden(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('header:show', show)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('header:show', show)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.header = hidden ? 'hidden' : 'shown'
  }, [hidden])

  useEffect(() => {
    if (!menu) return
    lockScroll('menu')
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll('menu')
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  useGSAP(
    () => {
      const el = overlay.current
      const q = gsap.utils.selector(overlay)
      const duration = reducedMotion ? 0 : 0.8
      if (menu) {
        gsap
          .timeline()
          .set(el, { visibility: 'visible' })
          .fromTo(
            el,
            { clipPath: 'circle(0% at 100% 0%)' },
            { clipPath: 'circle(150% at 100% 0%)', duration, ease: 'power3.inOut' },
          )
          .fromTo(
            q('.menu-item'),
            { yPercent: 110 },
            { yPercent: 0, duration, stagger: 0.06, ease: 'expo.out' },
            '-=0.4',
          )
      } else {
        gsap.to(el, {
          clipPath: 'circle(0% at 100% 0%)',
          duration: duration * 0.7,
          ease: 'power3.inOut',
          onComplete: () => gsap.set(el, { visibility: 'hidden' }),
        })
      }
    },
    { dependencies: [menu] },
  )

  useGSAP(
    () => {
      if (count && !reducedMotion) {
        gsap.fromTo(badge.current, { scale: 1.8 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
      }
    },
    { dependencies: [count] },
  )

  const overHero = location.pathname === '/' && !solid && !menu
  const tone = menu ? 'text-paper' : overHero ? 'text-white' : 'text-ink'

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[95] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper focus:translate-y-0"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-500 ease-expo ${tone} ${hidden && !menu ? '-translate-y-full' : ''} ${solid && !menu ? 'bg-paper/80 shadow-[0_1px_0_rgb(20_18_16/0.08)] backdrop-blur-xl' : ''}`}
      >
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-8">
          <nav aria-label="Main" className="hidden gap-7 text-[13px] font-bold lg:flex">
            {links.map((link) => (
              <TLink key={link.to} to={link.to}>
                <Roll>{link.label}</Roll>
              </TLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-label={menu ? 'Close menu' : 'Open menu'}
            className="relative size-10 justify-self-start lg:hidden"
          >
            <span className={`absolute left-2 h-0.5 w-6 bg-current transition-all duration-300 ${menu ? 'top-[19px] rotate-45' : 'top-[15px]'}`} />
            <span className={`absolute left-2 h-0.5 w-6 bg-current transition-all duration-300 ${menu ? 'top-[19px] -rotate-45' : 'top-[23px]'}`} />
          </button>

          <TLink to="/" aria-label="ORVA home" className="display text-4xl tracking-tight">
            ORVA<span className="text-accent">.</span>
          </TLink>

          <div className="flex items-center justify-self-end">
            <TLink to="/shop?search=1" aria-label="Search" className="hidden size-11 place-items-center rounded-full transition hover:bg-current/10 sm:grid">
              <SearchIcon />
            </TLink>
            <TLink to="/shop?cat=saved" aria-label={`Saved items: ${wishlist.length}`} className="relative grid size-11 place-items-center rounded-full transition hover:bg-current/10">
              <HeartIcon />
              {wishlist.length > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-accent" />}
            </TLink>
            <button
              type="button"
              id="bag-target"
              onClick={openCart}
              aria-label={`Open bag, ${count} items`}
              className="relative grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10"
            >
              <BagIcon />
              <span
                ref={badge}
                className={`absolute right-0.5 top-0.5 grid size-[18px] place-items-center rounded-full bg-accent text-[10px] font-extrabold text-white ${count ? '' : 'opacity-0'}`}
              >
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={overlay}
        inert={!menu}
        data-lenis-prevent
        className="invisible fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto bg-ink px-6 pb-8 pt-28 text-paper lg:hidden"
      >
        <nav aria-label="Mobile">
          {links.map((link) => (
            <div key={link.to} className="overflow-hidden">
              <TLink to={link.to} onClick={() => setMenu(false)} className="menu-item display block py-2 text-6xl">
                {link.label}
              </TLink>
            </div>
          ))}
        </nav>
        <div className="grid grid-cols-4 gap-2">
          {categories.map((c) => (
            <div key={c.id} className="overflow-hidden rounded-lg">
              <TLink to={`/shop?cat=${c.id}`} onClick={() => setMenu(false)} className="menu-item block">
                <img src={photo(c.photo, { w: 200, h: 260 })} alt={c.label} loading="lazy" className="aspect-[3/4] w-full object-cover" />
              </TLink>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Header
