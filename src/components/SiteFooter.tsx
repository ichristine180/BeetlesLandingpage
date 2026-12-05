import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import wordmark from '../assets/figma/wordmark-oversized.svg'
import { APP_STORE_URL, legalLinks, productLinks } from '../lib/links'
import { Stagger } from './motion'
import { openCookiePreferences } from '../lib/consent'
import { fadeUp } from '../lib/motion'

export function SiteFooter({ onLanding }: { onLanding: boolean }) {
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: wordmarkRef, offset: ['start end', 'end end'] })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['42%', '0%'])
  const prefix = onLanding ? '' : '/'
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <Stagger className="footer-columns" stagger={0.08} amount={0.3}>
          <motion.p className="footer-about" variants={fadeUp}>
            A calm social app for making friends and finding your person.
          </motion.p>
          <motion.nav className="footer-col" aria-label="Product" variants={fadeUp}>
            <p className="footer-col__title">Product</p>
            {productLinks.map((link) => (
              <a key={link.hash} href={`${prefix}${link.hash}`}>
                {link.label}
              </a>
            ))}
          </motion.nav>
          <motion.nav className="footer-col" aria-label="Legal" variants={fadeUp}>
            <p className="footer-col__title">Legal</p>
            {legalLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <button type="button" className="footer-col__button" onClick={openCookiePreferences}>
              Cookie settings
            </button>
          </motion.nav>
        </Stagger>

        <div className="footer-legal-row">
          <p>© {year} Beetles. All rights reserved.</p>
          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
            App Store
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className="footer-wordmark" ref={wordmarkRef}>
          <motion.img src={wordmark} alt="Beetles" width={1200} height={310.169} style={{ y: wordmarkY }} />
        </div>
      </div>
    </footer>
  )
}
