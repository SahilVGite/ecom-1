import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

function Hero() {
  const container = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Skip the animation for users who prefer reduced motion.
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-item', {
          y: 40,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        })
      })
    },
    { scope: container },
  )

  return (
    <section
      ref={container}
      className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center"
    >
      <h1 className="hero-item text-4xl font-bold tracking-tight sm:text-6xl">
        React + Tailwind + GSAP
      </h1>
      <p className="hero-item max-w-xl text-lg text-neutral-400">
        Your project is ready. Edit{' '}
        <code className="rounded bg-neutral-800 px-1.5 py-0.5 text-base text-neutral-200">
          src/App.jsx
        </code>{' '}
        to start building.
      </p>
      <a
        href="#features"
        className="hero-item rounded-full bg-emerald-400 px-6 py-3 font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
      >
        Scroll down
      </a>
    </section>
  )
}

export default Hero
