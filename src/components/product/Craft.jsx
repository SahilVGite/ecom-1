import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../lib/motion'
import LazyVideo from '../ui/LazyVideo'
import RevealText from '../ui/RevealText'

const stats = [
  { value: 30, suffix: ' days', label: 'to return it, free' },
  { value: 2, suffix: ' years', label: 'of repairs included' },
  { value: 100, suffix: '%', label: 'plastic-free packaging' },
]

function Craft() {
  const root = useRef(null)

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.fromTo(
        '.craft-film',
        { scale: 0.86, borderRadius: 60 },
        { scale: 1, borderRadius: 24, ease: 'none', scrollTrigger: { trigger: '.craft-film', start: 'top bottom', end: 'top 20%', scrub: 1 } },
      )
      gsap.utils.toArray('.stat').forEach((el) => {
        const counter = { n: 0 }
        gsap.to(counter, {
          n: Number(el.dataset.value),
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = Math.round(counter.n) + el.dataset.suffix
          },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="px-4 py-24 md:px-10">
      <div className="craft-film relative overflow-hidden rounded-3xl text-white">
        <LazyVideo src="/media/studio.mp4" poster="/media/studio.jpg" className="h-[70svh] min-h-[380px]" />
        <div className="pointer-events-none absolute inset-0 bg-black/40" />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
          <p className="eyebrow mb-5">Inside the studio</p>
          <RevealText className="display max-w-4xl text-5xl md:text-8xl">
            Made slowly, <em>on purpose</em>
          </RevealText>
        </div>
      </div>
      <dl className="mt-14 grid gap-10 text-center sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="mt-2 text-sm text-muted">{stat.label}</dt>
            <dd className="stat display text-6xl tabular-nums md:text-8xl" data-value={stat.value} data-suffix={stat.suffix}>
              {stat.value + stat.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Craft
