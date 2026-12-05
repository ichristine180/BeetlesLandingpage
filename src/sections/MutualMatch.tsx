import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import calendar3d from '../assets/figma/calendar-3d.webp'
import calendarShadow from '../assets/figma/calendar-3d-shadow.webp'
import coffee3d from '../assets/figma/coffee-3d.webp'
import coffeeShadow from '../assets/figma/shadow-coffee.svg'
import dashedArrow from '../assets/figma/dashed-arrow.svg'
import highlight from '../assets/figma/highlight-mutual.svg'
import heroWoman from '../assets/figma/hero-woman.webp'
import iconHeart from '../assets/figma/icon-heart.svg'
import iconLock from '../assets/figma/icon-lock.svg'
import iconMsg from '../assets/figma/icon-msg.svg'
import phoneMatch from '../assets/figma/phone-match.webp'
import photoFirstDate from '../assets/figma/photo-first-date.webp'
import phoneShadow from '../assets/figma/shadow-mutual-phone.svg'
import sparkA from '../assets/figma/spark-a.svg'
import sparkB from '../assets/figma/spark-b.svg'
import sparkC from '../assets/figma/spark-c.svg'
import { Pill } from '../components/brand'
import { AnimatedHeading, Stagger } from '../components/motion'
import { fadeUp, softPop } from '../lib/motion'

/** The visual half of the Figma banner (x 470 to 1200), kept as a fixed stage scaled to fit. */
const STAGE_W = 730
const STAGE_H = 668

const steps = [
  { title: 'Someone likes you', body: 'You see that a person is curious. Not who.' },
  { title: 'You like them back', body: 'Swipe on the people you are curious about too.' },
  { title: 'Mutual like, chat opens', body: 'Only now can either of you send the first message.' },
]

const faces: Array<{ src: string; style: CSSProperties }> = [
  { src: photoFirstDate, style: { width: '500%', height: '333.33%', left: '-40%', top: '-50%' } },
  { src: photoFirstDate, style: { width: '500%', height: '333.33%', left: '-370%', top: '-66.67%' } },
  { src: heroWoman, style: { width: '200%', height: '303.03%', left: '-50%', top: '-30.3%' } },
]

const sparks = [
  { src: sparkA, box: [337.74, 105.08, 32.133, 41.293], inner: [15.714, 38.45], rotate: -151.55, pad: [1.06, 2.6] },
  { src: sparkB, box: [355.7, 135.88, 37.204, 25.159], inner: [14.083, 34.459], rotate: -110.29, pad: [1.19, 2.9] },
  { src: sparkC, box: [318.71, 102.84, 15.011, 34.827], inner: [14.083, 34.459], rotate: 178.45, pad: [1.19, 2.9] },
] as const

export function MutualMatch() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    // On phones the stage trims its empty side margins (--stage-crop) so the card reads larger.
    const observer = new ResizeObserver(([entry]) => {
      const crop = Number.parseFloat(getComputedStyle(stage).getPropertyValue('--stage-crop')) || 0
      stage.style.setProperty('--s', String(entry.contentRect.width / (STAGE_W - 2 * crop)))
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress: raw } = useScroll({ target: wrapRef, offset: ['start end', 'end start'] })
  const progress = useSpring(raw, { stiffness: 110, damping: 24, mass: 0.5 })
  const compact = useCompact()

  return (
    <section className="section mutual" aria-labelledby="mutual-title">
      <div className="container section-stack section-stack--tight">
        <div className="section-heading">
          <Stagger className="mutual__heading" stagger={0.08}>
            <motion.div variants={fadeUp}>
              <Pill tone="coral">Mutual matches only</Pill>
            </motion.div>
            <AnimatedHeading
              id="mutual-title"
              className="display-lg"
              lines={[['Someone is curious'], [{ text: 'about you.', tone: 'muted' }]]}
            />
          </Stagger>
          <motion.p
            className="section-heading__note mutual__note"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
          >
            You can't message just anyone on Beetles. When someone likes you, you only know that they are curious.
            Like them back, and if it's mutual, the chat opens for both of you.
          </motion.p>
        </div>

        <div className="mutual__wrap" ref={wrapRef}>
          <div className="mutual__banner">
            <Stagger className="mutual__steps" stagger={0.14} amount={0.4} role="list">
              {steps.map((step, index) => (
                <motion.div className="mutual-step" key={step.title} variants={fadeUp} role="listitem">
                  <span className={`mutual-step__num ${index === steps.length - 1 ? 'is-final' : ''}`}>{index + 1}</span>
                  <span className="mutual-step__text">
                    <h3 className="mutual-step__title">{step.title}</h3>
                    <span className="mutual-step__body">{step.body}</span>
                  </span>
                </motion.div>
              ))}
            </Stagger>

            <div className="mutual__stage" ref={stageRef} style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
              <div className="mutual__stage-inner" style={{ width: STAGE_W, height: STAGE_H }}>
                <img className="mutual__glow" src={highlight} alt="" />
                <Stagger className="mutual__layers" stagger={0.16} amount={0.35}>
                  <motion.div className="mutual-card-anchor" variants={softPop}>
                    <MysteryCard />
                  </motion.div>
                  {sparks.map((spark) => (
                    <motion.div
                      key={spark.src}
                      className="spark"
                      style={{ left: spark.box[0], top: spark.box[1], width: spark.box[2], height: spark.box[3] }}
                      variants={softPop}
                    >
                      <span
                        className="spark__line"
                        style={{ width: spark.inner[0], height: spark.inner[1], rotate: `${spark.rotate}deg` }}
                      >
                        <img
                          src={spark.src}
                          alt=""
                          style={{
                            left: `${-spark.pad[1]}%`,
                            top: `${-spark.pad[0]}%`,
                            width: `${100 + 2 * spark.pad[1]}%`,
                            height: `${100 + 2 * spark.pad[0]}%`,
                          }}
                        />
                      </span>
                    </motion.div>
                  ))}
                  <motion.img className="mutual__arrow" src={dashedArrow} alt="" variants={fadeUp} />
                  <img className="mutual__phone-shadow" src={phoneShadow} alt="" />
                  <motion.img
                    className="mutual__phone"
                    src={phoneMatch}
                    alt="Beetles match screen: you and Alfredo liked each other"
                    loading="lazy"
                    variants={fadeUp}
                  />
                  <motion.div className="chat-float-anchor" variants={softPop}>
                    <div className="chat-float">
                      <span className="chat-float__icon">
                        <img src={iconMsg} alt="" />
                      </span>
                      <span className="chat-float__text">
                        <span className="chat-float__title">Chat unlocked</span>
                        <span className="chat-float__sub">You both liked each other</span>
                      </span>
                    </div>
                  </motion.div>
                </Stagger>
              </div>
            </div>
          </div>

          <FloatingProp
            className="prop prop--calendar"
            src={calendar3d}
            shadow={calendarShadow}
            progress={progress}
            travel={reduce ? [0, 0] : compact ? [16, -8] : [40, 8]}
            tilt={reduce ? [0, 0] : [-7, 6]}
            bob={reduce ? 0 : 6}
          />
          <FloatingProp
            className="prop prop--coffee"
            src={coffee3d}
            shadow={coffeeShadow}
            progress={progress}
            travel={reduce ? [0, 0] : compact ? [-6, 40] : [12, 84]}
            tilt={reduce ? [0, 0] : [5, -6]}
            bob={reduce ? 0 : 5}
          />
        </div>
      </div>
    </section>
  )
}

const COMPACT_QUERY = '(max-width: 900px)'

function useCompact() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(COMPACT_QUERY)
      query.addEventListener('change', notify)
      return () => query.removeEventListener('change', notify)
    },
    () => window.matchMedia(COMPACT_QUERY).matches,
  )
}

/**
 * 3D prop floating over the banner. It drifts with the scroll and tilts a
 * little, while its shadow stays on the ground and fades as the prop lifts.
 */
function FloatingProp({
  className,
  src,
  shadow,
  progress,
  travel,
  tilt,
  bob,
}: {
  className: string
  src: string
  shadow: string
  progress: MotionValue<number>
  travel: [number, number]
  tilt: [number, number]
  bob: number
}) {
  const y = useTransform(progress, [0, 1], travel)
  const rotate = useTransform(progress, [0, 1], tilt)
  // Higher prop, softer and smaller shadow on the ground.
  const low = Math.min(...travel)
  const high = Math.max(...travel)
  const range = high > low ? [low, high] : [0, 1]
  const shadowOpacity = useTransform(y, range, [0.5, 1])
  const shadowScale = useTransform(y, range, [0.8, 1])

  return (
    <div className={className} aria-hidden="true">
      <motion.img className="prop__shadow" src={shadow} alt="" style={{ opacity: shadowOpacity, scale: shadowScale }} />
      <motion.div className="prop__body" style={{ y, rotate }}>
        <motion.div
          animate={bob > 0 ? { y: [0, -bob, 0] } : undefined}
          transition={{ duration: 4.5, delay: 0.8, ease: 'easeInOut' }}
        >
          <motion.img
            src={src}
            alt=""
            loading="lazy"
            initial={{ opacity: 0, scale: 0.7, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}

function MysteryCard() {
  return (
    <div className="mystery-card">
      <div className="mystery-card__head">
        <span className="mystery-card__lock">
          <img src={iconLock} alt="" />
        </span>
        <span className="mystery-card__titles">
          <span className="mystery-card__title">3 people are curious</span>
          <span className="mystery-card__sub">about you this week</span>
        </span>
      </div>
      <div className="mystery-card__faces">
        {faces.map((face, index) => (
          <span className="face" key={index}>
            <span className="face__blur">
              <img src={face.src} alt="" style={face.style} />
            </span>
          </span>
        ))}
        <span className="face face--question">?</span>
      </div>
      <p className="mystery-card__body">Like them back to find out who. If it is mutual, you can talk.</p>
      <span className="mystery-card__cta">
        <img src={iconHeart} alt="" />
        Like back
      </span>
    </div>
  )
}
