import { motion } from 'motion/react'
import highlightVoice from '../assets/figma/highlight-voice.svg'
import iconHelp from '../assets/figma/icon-help.svg'
import phoneChatVoice from '../assets/figma/phone-chat-voice.webp'
import phoneVoiceReply from '../assets/figma/phone-voice-reply.webp'
import shadowVoiceA from '../assets/figma/shadow-voice-a.svg'
import shadowVoiceB from '../assets/figma/shadow-voice-b.svg'
import { Stagger } from '../components/motion'
import { easeOut, fadeUp, softPop } from '../lib/motion'
import { Caption, PhoneTile } from '../components/PhoneTile'
import { SectionHeading } from '../components/SectionHeading'

const plans = [
  { day: 'Sat', date: '09', title: 'Sunrise hike, Lookout Trail', meta: '6 going, 4.8 km', action: 'Going', tone: 'stone' },
  { day: 'Sun', date: '14', title: 'Coffee walk by the river', meta: '4 going, 1.2 km', action: 'Join', tone: 'honey' },
] as const

export function SmallPosts() {
  return (
    <section className="section" aria-labelledby="small-posts-title">
      <div className="container section-stack">
        <SectionHeading
          id="small-posts-title"
          first="Small posts."
          second="Real conversations."
          note="Everything on Beetles is made to start a conversation, not to collect followers."
        />
        <Stagger className="posts-grid" stagger={0.14}>
          <motion.article className="posts-grid__voice" id="voice-notes" variants={fadeUp}>
            <PhoneTile
              width={588}
              height={560}
              tone="honey"
              layers={[
                { kind: 'art', src: shadowVoiceA, frame: [0, 473, 397, 55.562] },
                { kind: 'art', src: highlightVoice, frame: [43.51, -29.49, 520.98, 520.98] },
                {
                  kind: 'phone',
                  src: phoneVoiceReply,
                  frame: [90, 117, 190, 387],
                  depth: 10,
                  alt: 'Beetles voice reply screen',
                },
                { kind: 'art', src: shadowVoiceB, frame: [150, 505, 443, 62] },
                {
                  kind: 'phone',
                  src: phoneChatVoice,
                  frame: [250, 47, 240, 489],
                  depth: 24,
                  alt: 'Beetles chat with a voice note',
                },
              ]}
            />
            <Caption title="Voice notes" body="Hear someone before you meet them. Free in every chat." />
          </motion.article>

          <div className="posts-grid__side">
            <div className="posts-grid__pair">
              <motion.article variants={fadeUp}>
                <div className="mini-tile tile-stone">
                  <motion.div className="ui-card question-card" variants={softPop}>
                    <span className="question-card__title">
                      <img src={iconHelp} alt="" width={16} height={16} />
                      Best brunch nearby?
                    </span>
                    <span className="question-card__tags">
                      <span className="tag tag-butter">12 replies</span>
                      <span className="tag tag-stone">Food</span>
                    </span>
                  </motion.div>
                </div>
                <Caption title="Questions" body="Ask the neighborhood." />
              </motion.article>

              <motion.article variants={fadeUp}>
                <div className="mini-tile tile-butter">
                  <motion.div className="ui-card poll-card" variants={softPop}>
                    <span className="poll-card__title">Sunrise hike or late brunch?</span>
                    <PollBar width={93} tone="honey" value="62%" />
                    <PollBar width={57} tone="sand" value="38%" />
                  </motion.div>
                </div>
                <Caption title="Polls" body="Settle it together." />
              </motion.article>
            </div>

            <motion.article id="plans" variants={fadeUp}>
              <Stagger className="plans-tile" stagger={0.12} delay={0.2}>
                {plans.map((plan) => (
                  <motion.div className="plan-row" key={plan.title} variants={fadeUp}>
                    <span className="date-chip date-chip--lg">
                      <span className="date-chip__day">{plan.day}</span>
                      <span className="date-chip__num">{plan.date}</span>
                    </span>
                    <span className="plan-row__text">
                      <span className="plan-row__title">{plan.title}</span>
                      <span className="plan-row__meta">{plan.meta}</span>
                    </span>
                    <span className={`plan-row__action tag-${plan.tone}`}>{plan.action}</span>
                  </motion.div>
                ))}
              </Stagger>
              <Caption title="Plans" body="Small meetups in public places. See who is going before you join." />
            </motion.article>
          </div>
        </Stagger>
      </div>
    </section>
  )
}

function PollBar({ width, tone, value }: { width: number; tone: 'honey' | 'sand'; value: string }) {
  return (
    <span className="poll-bar">
      <motion.span
        className={`poll-bar__fill poll-bar__fill--${tone}`}
        initial={{ width: 0 }}
        whileInView={{ width }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: easeOut, delay: 0.5 }}
      />
      <span className="poll-bar__value">{value}</span>
    </span>
  )
}
