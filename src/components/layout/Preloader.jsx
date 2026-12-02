import { useRef, useState } from 'react'
import { categories } from '../../data/products'
import { useTransition } from '../../context/transition'
import { gsap, useGSAP } from '../../lib/gsap'
import { photo } from '../../lib/media'
import { reducedMotion } from '../../lib/motion'
import { lockScroll, unlockScroll } from '../../lib/scroll'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image()
    img.onload = img.onerror = resolve
    img.src = src
  })

function Preloader() {
  const { setLoaded } = useTransition()
  const [gone, setGone] = useState(false)
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) {
        setLoaded(true)
        setGone(true)
        return
      }

      let alive = true
      lockScroll('preload')
      const q = gsap.utils.selector(root)
      const counter = { n: 0 }
      const render = () => {
        q('.pre-count')[0].textContent = Math.round(counter.n)
        gsap.set(q('.pre-bar'), { scaleX: counter.n / 100 })
      }

      gsap.from(q('.pre-letter'), { yPercent: 110, duration: 1, stagger: 0.08, ease: 'expo.out' })
      gsap.from(q('.pre-fade'), { autoAlpha: 0, duration: 0.8, delay: 0.3 })
      const progress = gsap.to(counter, { n: 90, duration: 2, ease: 'power2.inOut', onUpdate: render })

      const assets = Promise.all([
        document.fonts.ready,
        loadImage('/media/hero.jpg'),
        ...categories.map((c) => loadImage(photo(c.photo, { w: 900, h: 1125 }))),
      ])

      // Wait for the key assets, but never hold the visitor for more than 5 seconds.
      Promise.all([Promise.race([assets, wait(5000)]), wait(2000)]).then(() => {
        if (!alive) return
        progress.kill()
        gsap
          .timeline({ onComplete: () => setGone(true) })
          .to(counter, { n: 100, duration: 0.5, ease: 'power2.out', onUpdate: render })
          .to(q('.pre-letter'), { yPercent: -110, duration: 0.7, stagger: 0.05, ease: 'expo.in' }, '+=0.15')
          .to(q('.pre-fade'), { autoAlpha: 0, duration: 0.3 }, '<')
          .to(root.current, {
            yPercent: -100,
            borderBottomLeftRadius: '50% 18%',
            borderBottomRightRadius: '50% 18%',
            duration: 1,
            ease: 'expo.inOut',
          })
          .add(() => {
            unlockScroll('preload')
            setLoaded(true)
          }, '-=0.45')
      })

      return () => {
        alive = false
        unlockScroll('preload')
      }
    },
    { scope: root },
  )

  if (gone) return null

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden bg-ink text-paper" role="status">
      <span className="sr-only">Loading ORVA</span>
      <div className="flex h-full flex-col justify-between p-6 md:p-10" aria-hidden="true">
        <p className="pre-fade eyebrow">Winter 2026 Collection</p>
        <div className="display flex justify-center overflow-hidden pb-4 text-[28vw] md:text-[18vw]">
          {'ORVA'.split('').map((letter, i) => (
            <span key={i} className="pre-letter inline-block">
              {letter}
            </span>
          ))}
        </div>
        <div>
          <div className="pre-fade flex items-end justify-between">
            <p className="eyebrow">Dressing the room</p>
            <p className="display text-6xl tabular-nums md:text-8xl">
              <span className="pre-count">0</span>
              <span className="text-accent">%</span>
            </p>
          </div>
          <div className="mt-4 h-px bg-paper/20">
            <div className="pre-bar h-full origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Preloader
