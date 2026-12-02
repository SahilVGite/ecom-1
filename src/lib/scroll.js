import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { reducedMotion } from './motion'

let lenis = null
const locks = new Set()

function applyLocks() {
  const locked = locks.size > 0
  document.documentElement.classList.toggle('scroll-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}

export function initSmoothScroll() {
  if (reducedMotion) return () => {}

  lenis = new Lenis({ lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  applyLocks()

  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}

export function lockScroll(key) {
  locks.add(key)
  applyLocks()
}

export function unlockScroll(key) {
  locks.delete(key)
  applyLocks()
}

export function scrollToTop({ smooth = false } = {}) {
  if (lenis) lenis.scrollTo(0, { immediate: !smooth, force: true })
  else window.scrollTo(0, 0)
}
