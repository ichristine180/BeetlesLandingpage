import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import highlightCta from '../assets/figma/highlight-cta.svg'
import phoneFeed from '../assets/figma/phone-feed.webp'
import phonePlan from '../assets/figma/phone-plan.webp'
import phoneSearch from '../assets/figma/phone-search-partners.webp'
import shadowCtaA from '../assets/figma/shadow-cta-a.svg'
import shadowCtaB from '../assets/figma/shadow-cta-b.svg'
import { AndroidSoonButton, AppStoreButton } from '../components/brand'
import { HoneyShader } from '../components/HoneyShader'
import { PauseButton } from '../components/PauseButton'
import { AnimatedHeading, Stagger } from '../components/motion'
import { fadeUp } from '../lib/motion'
import { box } from '../lib/layout'

const W = 670
const H = 663

export function FinalCta() {
  const visualRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [shaderPaused, setShaderPaused] = useState(false)
  const { scrollYProgress: rawProgress } = useScroll({ target: visualRef, offset: ['start end', 'end end'] })
  // Read scroll through a spring: smoother, and keeps the mapping in JS (the
  // accelerated scroll timeline path mis-maps these offsets for opacity).
  const scrollYProgress = useSpring(rawProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  const rise = (from: number) => (reduce ? ['0%', '0%'] : [`${from}%`, '0%'])
  const frontY = useTransform(scrollYProgress, [0, 1], rise(34))
  const leftY = useTransform(scrollYProgress, [0, 1], rise(46))
  const rightY = useTransform(scrollYProgress, [0, 1], rise(52))
  const shadowOpacity = useTransform(scrollYProgress, [0.4, 1], reduce ? [1, 1] : [0, 1])
  // Phones fade in one after another: front first, then left, then right.
  const fadeTo = reduce ? [1, 1] : [0, 1]
  const settleTo = reduce ? [1, 1] : [0.92, 1]
  const frontOpacity = useTransform(scrollYProgress, [0.02, 0.32], fadeTo)
  const leftOpacity = useTransform(scrollYProgress, [0.3, 0.62], fadeTo)
  const rightOpacity = useTransform(scrollYProgress, [0.42, 0.74], fadeTo)
  const frontScale = useTransform(scrollYProgress, [0.02, 0.6], settleTo)
  const leftScale = useTransform(scrollYProgress, [0.3, 0.85], settleTo)
  const rightScale = useTransform(scrollYProgress, [0.42, 0.95], settleTo)

  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <HoneyShader paused={shaderPaused} />
      {!reduce && (
        <PauseButton
          className="final-cta__pause"
          paused={shaderPaused}
          onToggle={() => setShaderPaused((value) => !value)}
          what="background animation"
        />
      )}
      <img className="final-cta__glow" src={highlightCta} alt="" />
      <div className="final-cta__row">
        <Stagger className="final-cta__copy" stagger={0.1} amount={0.4}>
          <AnimatedHeading
            id="final-cta-title"
            className="display-cta"
            lines={[['Your people are'], [{ text: 'closer', tone: 'coral' }, ' than you think.']]}
          />
          <motion.p className="final-cta__lede" variants={fadeUp}>
            Download Beetles, pick your interests and see who is nearby.
          </motion.p>
          <motion.div className="button-row" variants={fadeUp}>
            <AppStoreButton />
            <AndroidSoonButton icon="google" />
          </motion.div>
        </Stagger>

        <div className="final-cta__visual" ref={visualRef} style={{ aspectRatio: `${W} / ${H}` }}>
          <motion.img
            className="final-cta__shadow"
            src={shadowCtaA}
            alt=""
            style={{ ...box(96.86, 625.14, 443.143, 47.723, W, H), opacity: shadowOpacity }}
          />
          <motion.img
            className="final-cta__shadow"
            src={shadowCtaB}
            alt=""
            style={{ ...box(342, 593, 347.142, 37.385, W, H), opacity: shadowOpacity }}
          />
          <motion.img
            className="final-cta__shadow"
            src={shadowCtaB}
            alt=""
            style={{ ...box(-39, 590.86, 347.142, 37.385, W, H), opacity: shadowOpacity }}
          />
          <div className="final-cta__phones">
            <motion.img
              className="final-cta__phone"
              src={phonePlan}
              alt="Beetles plans feed"
              loading="lazy"
              style={{ ...box(11.39, 125.89, 238.605, 486.002, W, H), y: leftY, opacity: leftOpacity, scale: leftScale }}
            />
            <motion.img
              className="final-cta__phone"
              src={phoneSearch}
              alt="Beetles Search Partners card"
              loading="lazy"
              style={{ ...box(421.6, 125.34, 239.286, 487.687, W, H), y: rightY, opacity: rightOpacity, scale: rightScale }}
            />
            <motion.img
              className="final-cta__phone"
              src={phoneFeed}
              alt="Beetles home feed with today's question"
              loading="lazy"
              style={{ ...box(188.01, 45.58, 296.259, 603.912, W, H), y: frontY, opacity: frontOpacity, scale: frontScale }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
