import type { RefObject } from 'react'
import { useReducedMotion, useScroll, useTransform, type MotionValue, type Variants } from 'motion/react'

export const easeOut = [0.22, 1, 0.36, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: easeOut } },
}

export const softPop: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 22, mass: 0.8 },
  },
}

export const wordVariants: Variants = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: '0em',
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: easeOut },
  },
}

export function staggerContainer(stagger = 0.08, delay = 0): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
}

/**
 * Scroll linked vertical drift. The element sits at its design position when
 * its center crosses the viewport center and drifts by +/- distance around it.
 */
export function useParallax(target: RefObject<HTMLElement | null>, distance: number): MotionValue<number> {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] })
  return useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance])
}
