import { useRef, type CSSProperties, type ReactNode } from 'react'
import { motion, type Variants } from 'motion/react'
import { fadeUp, staggerContainer, useParallax, wordVariants } from '../lib/motion'

type StaggerProps = {
  children: ReactNode
  className?: string
  stagger?: number
  delay?: number
  amount?: number
  id?: string
  role?: string
}

/** Reveals its direct motion children one after another when scrolled into view. */
export function Stagger({ children, className, stagger = 0.09, delay = 0, amount = 0.25, id, role }: StaggerProps) {
  return (
    <motion.div
      id={id}
      role={role}
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  )
}

export function Reveal({
  children,
  className,
  variants = fadeUp,
}: {
  children: ReactNode
  className?: string
  variants?: Variants
}) {
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  )
}

export type HeadingPart = { text: string; tone?: 'muted' | 'coral' }
export type HeadingLine = Array<string | HeadingPart>

/**
 * Display heading that blurs in word by word. Lines are rendered as block
 * spans so the Figma line breaks are preserved at every breakpoint.
 */
export function AnimatedHeading({
  as: Tag = 'h2',
  lines,
  className,
  id,
  delay = 0,
  immediate = false,
}: {
  as?: 'h1' | 'h2'
  lines: HeadingLine[]
  className?: string
  id?: string
  delay?: number
  immediate?: boolean
}) {
  const MotionTag = Tag === 'h1' ? motion.h1 : motion.h2
  const trigger = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.6 } }

  return (
    <MotionTag id={id} className={className} variants={staggerContainer(0.06, delay)} {...trigger}>
      {lines.map((line, lineIndex) => (
        <span className="heading-line" key={lineIndex}>
          {line.map((part, partIndex) => {
            const { text, tone } = typeof part === 'string' ? { text: part, tone: undefined } : part
            const words = text.split(/(\s+)/)
            return (
              <span key={partIndex} className={tone ? `tone-${tone}` : undefined}>
                {words.map((word, wordIndex) =>
                  word.trim() === '' ? (
                    word
                  ) : (
                    <motion.span className="heading-word" variants={wordVariants} key={wordIndex}>
                      {word}
                    </motion.span>
                  ),
                )}
              </span>
            )
          })}
        </span>
      ))}
    </MotionTag>
  )
}

/** Convenience wrapper that owns its own ref and applies useParallax. */
export function Parallax({
  children,
  className,
  distance,
  style,
}: {
  children: ReactNode
  className?: string
  distance: number
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const y = useParallax(ref, distance)
  return (
    <motion.div ref={ref} className={className} style={{ ...style, y }}>
      {children}
    </motion.div>
  )
}
