import { useRef, useState } from 'react'
import { categories } from '../../data/products'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import { scrollToTop } from '../../lib/scroll'
import { ArrowIcon } from '../ui/Icons'
import RevealText from '../ui/RevealText'
import Roll from '../ui/Roll'
import TLink from '../ui/TLink'

function Footer() {
  const [joined, setJoined] = useState(false)
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.word-letter', {
        yPercent: 100,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
      })
    },
    { scope: root },
  )

  const subscribe = (event) => {
    event.preventDefault()
    setJoined(true)
  }

  return (
    <footer ref={root} className="overflow-hidden bg-ink px-5 pt-20 text-paper md:px-10 md:pt-28">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <RevealText className="display max-w-lg text-5xl md:text-7xl">
            Get first look at every <em className="text-accent">drop.</em>
          </RevealText>
          {joined ? (
            <p className="mt-10 text-lg font-semibold" role="status">
              You are on the list. (This is a demo, so no email was sent.)
            </p>
          ) : (
            <form onSubmit={subscribe} className="mt-10 flex max-w-md items-center border-b border-paper/30 focus-within:border-accent">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="Your email address"
                className="w-full bg-transparent py-4 text-lg outline-none placeholder:text-paper/40"
              />
              <button type="submit" aria-label="Subscribe" className="group grid size-12 shrink-0 place-items-center rounded-full bg-paper text-ink transition hover:bg-accent hover:text-white">
                <ArrowIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm lg:justify-self-end lg:gap-24">
          <div>
            <p className="eyebrow mb-5 text-paper/50">Shop</p>
            <ul className="space-y-3 font-semibold">
              {categories.map((c) => (
                <li key={c.id}>
                  <TLink to={`/shop?cat=${c.id}`}>
                    <Roll>{c.label}</Roll>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5 text-paper/50">House</p>
            <ul className="space-y-3 font-semibold">
              <li>
                <TLink to="/">
                  <Roll>Home</Roll>
                </TLink>
              </li>
              <li>
                <TLink to="/shop">
                  <Roll>All products</Roll>
                </TLink>
              </li>
              <li>
                <TLink to="/shop?cat=saved">
                  <Roll>Saved items</Roll>
                </TLink>
              </li>
              <li>
                <button type="button" onClick={() => scrollToTop({ smooth: true })}>
                  <Roll>Back to top ↑</Roll>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="wordmark display mt-16 flex justify-center text-[36vw] leading-[0.8]" aria-hidden="true">
        {'ORVA'.split('').map((letter, i) => (
          <span key={i} className="word-letter inline-block">
            {letter}
          </span>
        ))}
      </div>

      <p className="border-t border-paper/15 py-6 text-center text-xs text-paper/50">
        ORVA is a demo store. Photography from Unsplash, film from Mixkit. © 2026
      </p>
    </footer>
  )
}

export default Footer
