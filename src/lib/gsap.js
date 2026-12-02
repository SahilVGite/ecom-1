import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

// Register plugins once here, then import GSAP from this file everywhere.
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, Flip)

export { Flip, gsap, ScrollTrigger, SplitText, useGSAP }
