import { useRef, type CSSProperties } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import photoFirstDate from '../assets/figma/photo-first-date.webp'
import photoPicnic from '../assets/figma/photo-picnic.webp'
import { Pill } from '../components/brand'
import { Parallax, Stagger } from '../components/motion'
import { fadeUp } from '../lib/motion'
import { Caption } from '../components/PhoneTile'
import { SectionHeading } from '../components/SectionHeading'

export function RealLife() {
  return (
    <section className="section" aria-labelledby="real-life-title">
      <div className="container section-stack">
        <SectionHeading
          id="real-life-title"
          first="Made for real life."
          second="Not another feed."
          note="The point of Beetles is the coffee, the hike and the gig. The app just helps you find the people."
        />
        <Stagger className="zigzag zigzag-7-5" stagger={0.16}>
          <motion.article className="zigzag__a" variants={fadeUp}>
            <Photo
              src={photoPicnic}
              alt="Friends sharing food and laughing at a sunny picnic"
              ratio="690 / 460"
              imageStyle={{ left: '-30.65%', top: '-61.29%', width: '161.29%', height: '161.29%' }}
            />
            <Caption
              pill={<Pill tone="honey">Plans</Pill>}
              title="Weekend plans with new people"
              body="A picnic, a hike or a gig. Every plan shows who is going and how far it is."
            />
          </motion.article>
          <Parallax className="zigzag__b zigzag__b--photo" distance={-48}>
            <motion.article variants={fadeUp}>
              <Photo
                src={photoFirstDate}
                alt="A man smiling across the table on a relaxed first date at a cafe"
                ratio="486 / 540"
                imageStyle={{ left: 0, top: '-10%', width: '281.69%', height: '166.67%' }}
              />
              <Caption
                pill={<Pill tone="honey">Search Partners</Pill>}
                title="A slow first date"
                body="Match score first, voice notes next, coffee when it feels right."
              />
            </motion.article>
          </Parallax>
        </Stagger>
      </div>
    </section>
  )
}

/** Photo frame using the exact Figma crop, with a gentle zoom out as it scrolls through view. */
function Photo({
  src,
  alt,
  ratio,
  imageStyle,
}: {
  src: string
  alt: string
  ratio: string
  imageStyle: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.14, 1])

  return (
    <div ref={ref} className="photo" style={{ aspectRatio: ratio }}>
      <motion.div className="photo__zoom" style={{ scale }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" style={imageStyle} />
      </motion.div>
    </div>
  )
}
