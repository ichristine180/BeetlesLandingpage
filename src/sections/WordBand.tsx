import { Fragment, useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import dot from '../assets/figma/dot.svg'
import { PauseButton } from '../components/PauseButton'
import { wrap } from '../lib/layout'

const words = ['Friendship', 'Slow dating', 'Weekend plans', 'The friend zone, on purpose', 'Voice notes', 'Shared interests']

/**
 * Honey word band. Drifts continuously and borrows speed and direction from
 * the page scroll velocity, so it reacts to how fast you move.
 */
export function WordBand() {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const direction = useRef(1)
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce || paused) return
    // Base speed: 1.6% of the track width per second.
    let move = direction.current * -1.6 * (delta / 1000)
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    move += direction.current * -1.6 * (delta / 1000) * Math.abs(factor)
    baseX.set(baseX.get() + move)
  })

  const sequence = (hidden: boolean) => (
    <div className="word-band__group" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <Fragment key={word}>
          <span className="word-band__word">{word}</span>
          <img className="word-band__dot" src={dot} alt="" width={12} height={12} />
        </Fragment>
      ))}
    </div>
  )

  return (
    <section className="word-band" aria-label="What Beetles is for">
      <motion.div className="word-band__track" style={{ x }}>
        {sequence(false)}
        {sequence(true)}
      </motion.div>
      {!reduce && (
        <PauseButton
          className="word-band__pause"
          paused={paused}
          onToggle={() => setPaused((value) => !value)}
          what="scrolling words"
        />
      )}
    </section>
  )
}
