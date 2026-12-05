import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { navLinks } from '../lib/links'
import { GetAppButton, Logo } from './brand'
import { easeOut } from '../lib/motion'

export function SiteNav({ onLanding }: { onLanding: boolean }) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24))
  const prefix = onLanding ? '' : '/'

  return (
    <motion.header
      className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: easeOut }}
    >
      <div className="site-nav__inner">
        <a className="site-nav__brand" href={onLanding ? '#top' : '/'} aria-label="Beetles home">
          <Logo />
        </a>
        <nav className="site-nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.hash} href={`${prefix}${link.hash}`}>
              {link.label}
            </a>
          ))}
        </nav>
        <GetAppButton />
      </div>
    </motion.header>
  )
}
