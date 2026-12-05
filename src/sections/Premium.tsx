import { motion, type Variants } from 'motion/react'
import highlightPrice from '../assets/figma/highlight-price.svg'
import iconCheck from '../assets/figma/icon-check.svg'
import iconDownload from '../assets/figma/icon-download.svg'
import iconMinus from '../assets/figma/icon-minus.svg'
import { Pill } from '../components/brand'
import { AnimatedHeading, Stagger } from '../components/motion'
import { easeOut, fadeUp } from '../lib/motion'
import { APP_STORE_URL } from '../lib/links'

const rows = [
  { feature: 'Matching', free: true },
  { feature: 'Chat and voice notes', free: true },
  { feature: 'Unlimited daily likes', free: false },
  { feature: 'See who liked and viewed you', free: false },
  { feature: 'Values filters, Rewind and Incognito', free: false },
]

const row: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: easeOut } },
}

export function Premium() {
  return (
    <section className="section" id="premium" aria-labelledby="premium-title">
      <div className="container premium-grid">
        <div className="premium-compare">
          <AnimatedHeading
            id="premium-title"
            className="display-lg"
            lines={[['Free stays generous.'], [{ text: 'Premium goes deeper.', tone: 'muted' }]]}
          />
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Free</th>
                <th scope="col">Premium</th>
              </tr>
            </thead>
            <motion.tbody
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              {rows.map((item) => (
                <motion.tr key={item.feature} variants={row}>
                  <th scope="row">{item.feature}</th>
                  <td>{item.free ? <Check tone="stone" /> : <Minus />}</td>
                  <td>
                    <Check tone="honey" />
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>

        <Stagger className="price-tile" stagger={0.1} amount={0.35}>
          <img className="price-tile__glow" src={highlightPrice} alt="" />
          <motion.div variants={fadeUp}>
            <Pill tone="white">Beetles Premium</Pill>
          </motion.div>
          <motion.p className="price" variants={fadeUp}>
            <span className="price__amount">$9.99</span>
            <span className="price__period">per month</span>
          </motion.p>
          <motion.p className="price-tile__body" variants={fadeUp}>
            Matching, chat and voice notes stay free. Premium adds speed, insight and control in one simple monthly
            plan.
          </motion.p>
          <motion.div variants={fadeUp}>
            <a className="btn btn-coral btn-lg" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <img src={iconDownload} alt="" width={18} height={18} />
              <span>Get Premium in the app</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </motion.div>
          <motion.p className="fine-print fine-print--warm" variants={fadeUp}>
            Auto renews monthly, cancel anytime.
          </motion.p>
        </Stagger>
      </div>
    </section>
  )
}

function Check({ tone }: { tone: 'stone' | 'honey' }) {
  return (
    <span className={`check check-${tone}`} role="img" aria-label="Included">
      <img src={iconCheck} alt="" width={14} height={14} />
    </span>
  )
}

function Minus() {
  return <img className="minus" src={iconMinus} alt="Not included" width={16} height={16} />
}
