import { useEffect, type ReactNode } from 'react'
import { motion } from 'motion/react'
import cookiesHtml from '../content/legal/cookies.html?raw'
import privacyHtml from '../content/legal/privacy.html?raw'
import termsHtml from '../content/legal/terms.html?raw'
import { Pill } from '../components/brand'
import { AnimatedHeading, Stagger } from '../components/motion'
import { fadeUp } from '../lib/motion'
import { legalLinks } from '../lib/links'
import { ChildSafetyContent } from './ChildSafetyContent'
import { SupportContent } from './SupportContent'
import { DeleteAccountContent } from './DeleteAccountContent'

export type LegalDoc = 'privacy' | 'terms' | 'cookies' | 'child-safety' | 'support' | 'delete-account'

const docs: Record<LegalDoc, { title: string; path: string; intro: string; html?: string; content?: ReactNode }> = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy',
    intro: 'How Beetles collects, uses and protects your information.',
    html: privacyHtml,
  },
  terms: {
    title: 'Terms of Service',
    path: '/terms',
    intro: 'The agreement between you and Beetles for using the app and website.',
    html: termsHtml,
  },
  cookies: {
    title: 'Cookie Policy',
    path: '/cookies',
    intro: 'Why, how and when Beetles uses cookies on the website.',
    html: cookiesHtml,
  },
  'child-safety': {
    title: 'Child Safety Standards',
    path: '/childsaftey',
    intro: 'Our zero tolerance approach to protecting minors on Beetles.',
    content: <ChildSafetyContent />,
  },
  support: {
    title: 'Support',
    path: '/support',
    intro: 'Questions, feedback or problems with the app? Get in touch and we will help.',
    content: <SupportContent />,
  },
  'delete-account': {
    title: 'Delete your account',
    path: '/delete-account',
    intro: 'How to delete your Beetles account and data, in the app or from this page.',
    content: <DeleteAccountContent />,
  },
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const page = docs[doc]

  useEffect(() => {
    document.title = `${page.title} | Beetles`
  }, [page.title])

  return (
    <main className="legal" id="top" tabIndex={-1}>
      <div className="container legal__inner">
        <Stagger className="legal__hero" stagger={0.08}>
          <motion.div variants={fadeUp}>
            <Pill tone="coral">Beetles Dating App</Pill>
          </motion.div>
          <AnimatedHeading as="h1" className="display-lg" immediate lines={[[page.title]]} />
          <motion.p className="legal__intro" variants={fadeUp}>
            {page.intro}
          </motion.p>
          <motion.nav className="legal__tabs" aria-label="Legal documents" variants={fadeUp}>
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={link.href === page.path ? 'is-active' : undefined}
                aria-current={link.href === page.path ? 'page' : undefined}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        </Stagger>

        <motion.article
          className="legal__body"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {page.html ? <div dangerouslySetInnerHTML={{ __html: page.html }} /> : page.content}
        </motion.article>
      </div>
    </main>
  )
}
