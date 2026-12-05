import { motion } from 'motion/react'
import { AnimatedHeading } from './motion'
import { fadeUp } from '../lib/motion'

/** Two line display heading (second line muted) with an optional side note, as in the Figma heading rows. */
export function SectionHeading({
  id,
  first,
  second,
  note,
  secondTone = 'muted',
}: {
  id: string
  first: string
  second: string
  note?: string
  secondTone?: 'muted' | 'ink'
}) {
  return (
    <div className="section-heading">
      <AnimatedHeading
        id={id}
        className="display-lg"
        lines={[[first], [secondTone === 'muted' ? { text: second, tone: 'muted' } : second]]}
      />
      {note && (
        <motion.p
          className="section-heading__note"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
        >
          {note}
        </motion.p>
      )}
    </div>
  )
}
