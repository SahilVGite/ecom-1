import { useState } from 'react'
import { useTransition } from '../context/transition'
import { gsap, useGSAP } from '../lib/gsap'
import { reducedMotion } from '../lib/motion'

// Builds a page-entrance timeline that stays paused behind the preloader or curtain.
export function useIntro(build, scope) {
  const { ready } = useTransition()
  const [started, setStarted] = useState(ready)
  if (ready && !started) setStarted(true)

  useGSAP(
    () => {
      if (reducedMotion) return
      build(gsap.timeline({ paused: !started, defaults: { ease: 'expo.out', duration: 1.2 } }))
    },
    { scope, dependencies: [started], revertOnUpdate: true },
  )
}
