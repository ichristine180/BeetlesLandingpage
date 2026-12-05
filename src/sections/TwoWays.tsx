import { motion } from 'motion/react'
import highlightFriends from '../assets/figma/highlight-friends.svg'
import phoneFeed from '../assets/figma/phone-feed.webp'
import phoneMatch from '../assets/figma/phone-match.webp'
import phoneQuestion from '../assets/figma/phone-question.webp'
import phoneSearch from '../assets/figma/phone-search-partners.webp'
import shadowFriendsA from '../assets/figma/shadow-friends-a.svg'
import shadowFriendsB from '../assets/figma/shadow-friends-b.svg'
import shadowPartnersA from '../assets/figma/shadow-partners-a.svg'
import shadowPartnersB from '../assets/figma/shadow-partners-b.svg'
import { Pill } from '../components/brand'
import { Parallax, Stagger } from '../components/motion'
import { fadeUp } from '../lib/motion'
import { Caption, PhoneTile } from '../components/PhoneTile'
import { SectionHeading } from '../components/SectionHeading'

export function TwoWays() {
  return (
    <section className="section" aria-labelledby="two-ways-title">
      <div className="container section-stack">
        <SectionHeading
          id="two-ways-title"
          first="Two ways in."
          second="One calm app."
          note="Switch between Make Friends and Search Partners from the top of the app. Same people nearby, two different intentions."
        />
        <Stagger className="zigzag zigzag-7-5" stagger={0.16}>
          <motion.article className="zigzag__a" id="make-friends" variants={fadeUp}>
            <PhoneTile
              width={690}
              height={560}
              tone="butter"
              layers={[
                { kind: 'art', src: highlightFriends, frame: [52.51, 11.51, 520.98, 520.98] },
                { kind: 'art', src: shadowFriendsA, frame: [219, 505, 397, 62] },
                { kind: 'art', src: shadowFriendsB, frame: [43, 470, 367, 62] },
                {
                  kind: 'phone',
                  src: phoneQuestion,
                  frame: [120, 91, 205, 418],
                  depth: 10,
                  alt: 'Beetles question post with replies',
                },
                {
                  kind: 'phone',
                  src: phoneFeed,
                  frame: [300, 31, 250, 509],
                  depth: 24,
                  alt: 'Beetles Make Friends feed',
                },
              ]}
            />
            <Caption
              pill={<Pill>Make Friends</Pill>}
              title="Meet people through what you share."
              body="Ask a question, post a moment, run a poll or start a plan. Replies turn into real conversations."
            />
          </motion.article>

          <Parallax className="zigzag__b zigzag__b--offset" distance={-36}>
            <motion.article id="search-partners" variants={fadeUp}>
              <PhoneTile
                width={486}
                height={520}
                tone="stone"
                layers={[
                  { kind: 'art', src: shadowPartnersA, frame: [186, 436, 307, 62] },
                  { kind: 'art', src: shadowPartnersB, frame: [-61, 471, 531, 54] },
                  {
                    kind: 'phone',
                    src: phoneMatch,
                    frame: [250, 106, 180, 367],
                    depth: 10,
                    alt: 'Beetles match screen',
                  },
                  {
                    kind: 'phone',
                    src: phoneSearch,
                    frame: [90, 36, 230, 469],
                    depth: 24,
                    alt: 'Beetles Search Partners card with match score',
                  },
                ]}
              />
              <Caption
                pill={<Pill>Search Partners</Pill>}
                title="Look for a partner, calmly."
                body="Cards show what you have in common before you decide. Fewer swipes, better first messages."
              />
            </motion.article>
          </Parallax>
        </Stagger>
      </div>
    </section>
  )
}
