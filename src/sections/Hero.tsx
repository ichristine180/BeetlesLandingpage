import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'motion/react'
import heroWoman from '../assets/figma/hero-woman.webp'
import iconPlay from '../assets/figma/icon-play.svg'
import softSun from '../assets/figma/soft-sun.svg'
import { AndroidSoonButton, AppStoreButton, Pill } from '../components/brand'
import { AnimatedHeading } from '../components/motion'
import { easeOut, fadeUp, staggerContainer } from '../lib/motion'
import { box } from '../lib/layout'

const VISUAL_W = 588
const VISUAL_H = 640
const BOX_W = 540
const BOX_H = 620
const waveBars = [8, 16, 24, 12, 20, 28, 14, 22, 10, 18, 8, 14]

const floatIn: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.9 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 220, damping: 20, delay },
  }),
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // The visual is a fixed 588 x 640 Figma stage scaled to its column width.
  useEffect(() => {
    const visual = visualRef.current
    if (!visual) return
    const observer = new ResizeObserver(([entry]) => {
      visual.style.setProperty('--s', String(entry.contentRect.width / VISUAL_W))
    })
    observer.observe(visual)
    return () => observer.disconnect()
  }, [])
  const { scrollYProgress: rawProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const scrollYProgress = useSpring(rawProgress, { stiffness: 160, damping: 30, mass: 0.4 })
  const drift = (distance: number) => (reduce ? [0, 0] : [0, distance])
  const boxY = useTransform(scrollYProgress, [0, 1], drift(60))
  const womanY = useTransform(scrollYProgress, [0, 1], drift(-40))
  const sunScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.12])
  const planY = useTransform(scrollYProgress, [0, 1], drift(-150))
  const matchY = useTransform(scrollYProgress, [0, 1], drift(-90))
  const voiceY = useTransform(scrollYProgress, [0, 1], drift(-200))
  const copyY = useTransform(scrollYProgress, [0, 1], drift(80))
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], reduce ? [1, 1] : [1, 0.2])

  const idle = (amplitude: number, duration: number) =>
    reduce
      ? undefined
      : {
          y: [0, -amplitude, 0],
          transition: { duration: Math.min(duration, 4.5), delay: 1.4, ease: 'easeInOut' as const },
        }

  return (
    <section className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          style={{ y: copyY, opacity: copyOpacity }}
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <Pill tone="coral">Slow dating and real friendship</Pill>
          </motion.div>
          <AnimatedHeading
            as="h1"
            id="hero-title"
            className="display-xl"
            immediate
            delay={0.2}
            lines={[['Friends first.'], [{ text: 'Maybe more.', tone: 'coral' }]]}
          />
          <motion.p className="hero-lede" variants={fadeUp}>
            Beetles is a calm social app for meeting people near you through what you both love. Start as friends,
            or look for a partner. No endless swiping.
          </motion.p>
          <motion.div className="button-row" variants={fadeUp}>
            <AppStoreButton />
            <AndroidSoonButton icon="play" />
          </motion.div>
          <motion.p className="fine-print" variants={fadeUp}>
            Free to download. Chat and voice notes are free for everyone.
          </motion.p>
        </motion.div>

        <div className="hero-visual" ref={visualRef} style={{ aspectRatio: `${VISUAL_W} / ${VISUAL_H}` }}>
          <div className="hero-stage" style={{ width: VISUAL_W, height: VISUAL_H }}>
          <motion.div
            className="hero-box"
            style={{ ...box(48, 10, BOX_W, BOX_H, VISUAL_W, VISUAL_H), y: boxY }}
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: easeOut, delay: 0.15 }}
          >
            <motion.img
              className="hero-sun"
              src={softSun}
              alt=""
              style={{ ...box(10, 60, 520, 520, BOX_W, BOX_H), scale: sunScale }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: easeOut, delay: 0.3 }}
            />
            <motion.div className="hero-woman" style={{ ...box(35, 50, 470, 705, BOX_W, BOX_H), y: womanY }}>
              <motion.img
                src={heroWoman}
                alt="Smiling woman checking Beetles on her phone"
                width={1024}
                height={1536}
                fetchPriority="high"
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: easeOut, delay: 0.4 }}
              />
            </motion.div>
          </motion.div>

          <motion.div className="hero-float-anchor hero-float-anchor--plan" style={{ left: 0, top: `${(92 / VISUAL_H) * 100}%`, y: planY }}>
            <motion.div variants={floatIn} custom={0.9} initial="hidden" animate="visible">
              <motion.div className="float-card float-plan" animate={idle(6, 5.5)}>
                <span className="date-chip">
                  <span className="date-chip__day">Sun</span>
                  <span className="date-chip__num">14</span>
                </span>
                <span className="float-plan__text">
                  <span className="float-plan__title">Coffee walk by the river</span>
                  <span className="float-plan__meta">4 going, 1.2 km away</span>
                </span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-float-anchor hero-float-anchor--match"
            style={{ left: `${(380 / VISUAL_W) * 100}%`, top: `${(300 / VISUAL_H) * 100}%`, y: matchY }}
          >
            <motion.div variants={floatIn} custom={1.05} initial="hidden" animate="visible">
              <motion.div className="float-card float-match" animate={idle(8, 6.5)}>
                <span className="float-match__score">87%</span>
                <span className="float-match__label">in common with Noor</span>
                <span className="meter">
                  <motion.span
                    className="meter__fill"
                    initial={{ width: 0 }}
                    animate={{ width: 130 }}
                    transition={{ duration: 1.2, ease: easeOut, delay: 1.4 }}
                  />
                </span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-float-anchor hero-float-anchor--voice"
            style={{ left: `${(20 / VISUAL_W) * 100}%`, top: `${(520 / VISUAL_H) * 100}%`, y: voiceY }}
          >
            <motion.div variants={floatIn} custom={1.2} initial="hidden" animate="visible">
              <motion.div className="float-card float-voice" animate={idle(5, 4.8)}>
                <span className="float-voice__play">
                  <img src={iconPlay} alt="" width={12} height={12} />
                </span>
                <span className="wave" aria-hidden="true">
                  {waveBars.map((height, index) => (
                    <motion.span
                      key={index}
                      className="wave__bar"
                      style={{ height }}
                      animate={reduce ? undefined : { scaleY: [1, 0.55, 1] }}
                      transition={{ duration: 1.1, repeat: 3, ease: 'easeInOut', delay: index * 0.08 }}
                    />
                  ))}
                </span>
                <span className="float-voice__time">0:12</span>
              </motion.div>
            </motion.div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
