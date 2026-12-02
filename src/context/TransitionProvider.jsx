import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { productById } from '../data/products'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'
import { lockScroll, scrollToTop, unlockScroll } from '../lib/scroll'
import { useStore } from './store'
import { TransitionContext } from './transition'

function labelFor(url) {
  if (url.pathname === '/') return 'Home'
  if (url.pathname.startsWith('/product/')) {
    return productById[url.pathname.split('/')[2]]?.name ?? 'ORVA'
  }
  const cat = url.searchParams.get('cat')
  return cat ? cat[0].toUpperCase() + cat.slice(1) : 'The Shop'
}

// Covers the screen with a curtain, swaps the route, then reveals the new page.
function TransitionProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { closeCart } = useStore()
  const [loaded, setLoaded] = useState(false)
  const [covering, setCovering] = useState(false)
  const [label, setLabel] = useState('')
  const curtain = useRef(null)
  const busy = useRef(false)
  const pending = useRef(false)
  const lastPath = useRef(location.pathname)

  const go = useCallback(
    (to) => {
      if (busy.current) return
      closeCart()
      const url = new URL(to, window.location.origin)

      if (url.pathname === location.pathname) {
        if (url.search === location.search) scrollToTop({ smooth: true })
        else navigate(to)
        return
      }

      if (reducedMotion) {
        navigate(to)
        return
      }

      busy.current = true
      setLabel(labelFor(url))
      setCovering(true)
      lockScroll('transition')

      const q = gsap.utils.selector(curtain)
      gsap
        .timeline({
          onComplete: () => {
            pending.current = true
            navigate(to)
          },
        })
        .set(curtain.current, { display: 'block' })
        .fromTo(
          q('.curtain-panel'),
          { yPercent: 101 },
          { yPercent: 0, duration: 0.7, stagger: 0.06, ease: 'power4.inOut' },
        )
        .fromTo(
          q('.curtain-label'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.5, ease: 'power3.out' },
          '-=0.35',
        )
    },
    [closeCart, location.pathname, location.search, navigate],
  )

  useLayoutEffect(() => {
    const pathChanged = lastPath.current !== location.pathname
    lastPath.current = location.pathname
    // Filter changes keep the scroll position.
    if (!pathChanged && !pending.current) return
    scrollToTop()

    requestAnimationFrame(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })

    // Browser back/forward swaps the page without a curtain.
    if (!pending.current) return
    pending.current = false

    const q = gsap.utils.selector(curtain)
    gsap
      .timeline({
        delay: 0.25,
        onComplete: () => {
          gsap.set(curtain.current, { display: 'none' })
          busy.current = false
        },
      })
      .to(q('.curtain-label'), { yPercent: -110, duration: 0.4, ease: 'power3.in' })
      .to(q('.curtain-panel'), { yPercent: -101, duration: 0.8, stagger: 0.06, ease: 'power4.inOut' })
      .add(() => {
        setCovering(false)
        unlockScroll('transition')
      }, '-=0.55')
  }, [location.key, location.pathname])

  const value = useMemo(
    () => ({ go, ready: loaded && !covering, loaded, setLoaded }),
    [go, loaded, covering],
  )

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div ref={curtain} className="fixed inset-0 z-[90] hidden" aria-hidden="true">
        <div className="absolute inset-0 flex">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="curtain-panel -mr-px h-full flex-1 bg-ink" />
          ))}
        </div>
        <div className="relative flex h-full items-center justify-center px-6">
          <div className="overflow-hidden py-3">
            <p className="curtain-label display text-center text-5xl italic text-paper md:text-8xl">
              {label}
              <span className="text-accent">.</span>
            </p>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  )
}

export default TransitionProvider
