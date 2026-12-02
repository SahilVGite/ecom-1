import { gsap } from './gsap'
import { reducedMotion } from './motion'

// Clones a product image and flies it into the bag icon in the header.
export function flyToBag(source) {
  const target = document.getElementById('bag-target')
  if (!source || !target || reducedMotion) return

  window.dispatchEvent(new Event('header:show'))

  const from = source.getBoundingClientRect()
  const to = target.getBoundingClientRect()
  const clone = document.createElement('img')
  clone.src = source.currentSrc || source.src
  clone.alt = ''
  Object.assign(clone.style, {
    position: 'fixed',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    maxWidth: 'none',
    objectFit: 'cover',
    borderRadius: '16px',
    zIndex: 85,
    pointerEvents: 'none',
    boxShadow: '0 20px 50px rgb(0 0 0 / 0.25)',
  })
  document.body.appendChild(clone)

  gsap
    .timeline({ onComplete: () => clone.remove() })
    .to(clone, {
      left: to.left + to.width / 2 - 12,
      top: Math.max(to.top, 20) + to.height / 2 - 12,
      width: 24,
      height: 24,
      borderRadius: 24,
      rotate: 12,
      duration: 0.9,
      ease: 'power3.inOut',
    })
    .fromTo(
      target,
      { scale: 1.4 },
      { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)', clearProps: 'transform' },
    )
}
