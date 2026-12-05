import { useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { AnimatedHeading } from '../components/motion'

const steps = [
  { title: 'Pick your interests', body: 'Coffee, hiking, live music, books. Your feed starts from what you like.' },
  { title: 'Join the conversation', body: 'Answer questions, vote in polls, react to moments nearby.' },
  { title: 'Talk in chat', body: 'Text or send a voice note. Chat is free for everyone.' },
  { title: 'Meet at a plan', body: 'Join a small plan in a public place, or make your own.' },
]

/**
 * Scroll driven timeline: the scroll range is split into one segment per
 * step. Each step fades in at the start of its segment and its rule fills
 * across the segment, so the steps play one after another as you scroll.
 */
export function Steps() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.85', 'end 0.5'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })

  return (
    <section className="section" aria-labelledby="steps-title">
      <div className="container section-stack section-stack--tight">
        <AnimatedHeading id="steps-title" className="display-lg" lines={[['From hello'], ['to a real plan.']]} />
        <div className="steps" ref={timelineRef} role="list">
          {steps.map((item, index) => (
            <Step key={item.title} index={index} progress={progress} reduce={!!reduce} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Step({
  index,
  title,
  body,
  progress,
  reduce,
}: {
  index: number
  title: string
  body: string
  progress: MotionValue<number>
  reduce: boolean
}) {
  const start = index / steps.length
  const end = (index + 1) / steps.length

  // The rule fill is scrubbed by the scroll. The text itself snaps fully in
  // (or out) once its turn is reached, so it never rests half transparent
  // and always keeps full contrast.
  const fill = useTransform(progress, [start, end], reduce ? [1, 1] : [0, 1])
  const [shown, setShown] = useState(false)
  useMotionValueEvent(progress, 'change', (value) => setShown(value > start + 0.01))
  const visible = reduce || shown

  return (
    <div className="step" role="listitem">
      <span className="step__track" aria-hidden="true">
        <motion.span className="step__rule" style={{ scaleX: fill }} />
      </span>
      <motion.div
        className="step__content"
        initial={false}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="step__number"
          initial={false}
          animate={visible ? { scale: 1, backgroundColor: '#f7c95c' } : { scale: 0.5, backgroundColor: '#efebe3' }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        >
          {index + 1}
        </motion.span>
        <h3 className="step__title">{title}</h3>
        <p className="step__body">{body}</p>
      </motion.div>
    </div>
  )
}
