import './App.css'
import { lazy, Suspense } from 'react'
import { MotionConfig } from 'motion/react'
import { SiteFooter } from './components/SiteFooter'
import { SiteNav } from './components/SiteNav'
import { LandingPage } from './pages/LandingPage'
import type { LegalDoc } from './pages/LegalPage'

// Legal documents are long; keep them out of the landing page bundle.
const LegalPage = lazy(() => import('./pages/LegalPage').then((module) => ({ default: module.LegalPage })))

const routes: Record<string, LegalDoc> = {
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/cookies': 'cookies',
  '/childsaftey': 'child-safety',
  '/child-safety': 'child-safety',
  '/support': 'support',
  '/delete-account': 'delete-account',
}

function resolveRoute(pathname: string): LegalDoc | null {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return routes[clean] ?? null
}

function App() {
  const legalDoc = resolveRoute(window.location.pathname)
  const onLanding = legalDoc === null

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#top">
          Skip to main content
        </a>
        <SiteNav onLanding={onLanding} />
        {legalDoc ? (
          <Suspense fallback={<main className="legal" />}>
            <LegalPage doc={legalDoc} />
          </Suspense>
        ) : (
          <LandingPage />
        )}
        <SiteFooter onLanding={onLanding} />
      </div>
    </MotionConfig>
  )
}

export default App
