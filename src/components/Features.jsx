import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

const features = [
  { title: 'React', text: 'Component-based UI, powered by Vite.' },
  { title: 'Tailwind CSS', text: 'Utility classes straight in your markup.' },
  { title: 'GSAP', text: 'Timelines and scroll-driven animation.' },
]

function Features() {
  const container = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.feature-card', {
          y: 60,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 70%',
          },
        })
      })
    },
    { scope: container },
  )

  return (
    <section
      id="features"
      ref={container}
      className="flex min-h-screen items-center justify-center px-6 py-24"
    >
      <ul className="grid w-full max-w-5xl gap-6 md:grid-cols-3">
        {features.map(({ title, text }) => (
          <li
            key={title}
            className="feature-card rounded-2xl border border-neutral-800 bg-neutral-900 p-8"
          >
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-neutral-400">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Features
