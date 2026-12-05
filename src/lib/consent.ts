/*
 * Cookie consent (CMP): vanilla-cookieconsent v3.
 *
 * Categories
 * - necessary: always on. Only the consent cookie itself (beetles_consent).
 * - analytics: off by default. Google Analytics loads only after opt-in, and
 *   only when VITE_GA_MEASUREMENT_ID is set at build time (not set today).
 * - marketing: off by default. No marketing services are in use today.
 *
 * To gate any other third-party script, add it to index.html as
 *   <script type="text/plain" data-category="analytics" src="..."></script>
 * and the CMP runs it only after that category is accepted.
 */
import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'

const GA_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim() || ''

type GtagWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [key: `ga-disable-${string}`]: boolean | undefined
}

function loadGoogleAnalytics(id: string) {
  const w = window as unknown as GtagWindow
  w[`ga-disable-${id}`] = false
  if (document.getElementById('ga-gtag')) return
  w.dataLayer = w.dataLayer || []
  w.gtag = function gtag() {
    // gtag expects the arguments object itself.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments)
  }
  w.gtag('js', new Date())
  w.gtag('config', id, { anonymize_ip: true })
  const script = document.createElement('script')
  script.id = 'ga-gtag'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)
}

function disableGoogleAnalytics(id: string) {
  ;(window as unknown as GtagWindow)[`ga-disable-${id}`] = true
}

function syncServices() {
  if (!GA_ID) return
  if (CookieConsent.acceptedCategory('analytics')) loadGoogleAnalytics(GA_ID)
  else disableGoogleAnalytics(GA_ID)
}

const policyLinks =
  'Read our <a href="/cookies">Cookie Policy</a> and <a href="/privacy">Privacy Policy</a>.'

const analyticsDescription = GA_ID
  ? 'Helps us understand how people use this site (Google Analytics). These cookies are only set if you turn this on.'
  : 'Beetles does not use analytics cookies right now. If we add them, they stay off unless you turn this on.'

const marketingDescription =
  'Beetles does not use advertising or marketing cookies right now. If we add them, they stay off unless you turn this on.'

/*
 * The consent banner is a non-modal region, but the library wraps Tab from its
 * last control back to its first. That would trap keyboard users in the banner
 * (WCAG 2.1.2), so let Tab / Shift+Tab leave it normally at either end.
 * The preferences dialog is a real modal and keeps its focus trap.
 */
function releaseBannerFocusTrap() {
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Tab') return
      const banner = document.querySelector<HTMLElement>('#cc-main .cm')
      const active = document.activeElement
      if (!banner || !active || !banner.contains(active)) return
      const focusable = [...banner.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
        (el) => el.offsetParent !== null,
      )
      const atEnd = event.shiftKey ? active === focusable[0] : active === focusable[focusable.length - 1]
      // Stop the library's wrap handler; the browser then moves focus as usual.
      if (atEnd) event.stopPropagation()
    },
    true,
  )
}

// After a keyboard choice in the banner, continue from the top of the page
// instead of the (now hidden) end of the document.
let usedKeyboard = false
function trackInputType() {
  window.addEventListener('keydown', () => (usedKeyboard = true), true)
  window.addEventListener('pointerdown', () => (usedKeyboard = false), true)
}

function restoreFocusAfterBanner(modalName: string) {
  if (modalName !== 'consentModal' || !usedKeyboard) return
  const active = document.activeElement
  if (active && active !== document.body && !active.closest('#cc-main')) return
  document.querySelector<HTMLElement>('.skip-link')?.focus()
}

export function openCookiePreferences() {
  CookieConsent.showPreferences()
}

export function initConsent() {
  releaseBannerFocusTrap()
  trackInputType()
  CookieConsent.run({
    revision: 1,
    // Always render the banner (the default hides it from automated browsers,
    // which would also hide it from accessibility testing tools).
    hideFromBots: false,
    cookie: {
      name: 'beetles_consent',
      expiresAfterDays: 182,
      sameSite: 'Lax',
    },
    guiOptions: {
      consentModal: {
        layout: 'box',
        position: 'bottom left',
        equalWeightButtons: true,
        flipButtons: false,
      },
      preferencesModal: {
        layout: 'box',
        equalWeightButtons: true,
        flipButtons: false,
      },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {
        autoClear: {
          cookies: [{ name: /^_ga/ }, { name: '_gid' }],
        },
      },
      marketing: {},
    },
    onConsent: syncServices,
    onChange: syncServices,
    onModalHide: ({ modalName }) => restoreFocusAfterBanner(modalName),
    language: {
      default: 'en',
      translations: {
        en: {
          consentModal: {
            title: 'Cookies on Beetles',
            description: `We use essential cookies to run this site and remember your choice. Optional analytics and marketing cookies stay off unless you allow them. ${policyLinks}`,
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject non-essential',
            showPreferencesBtn: 'Manage preferences',
          },
          preferencesModal: {
            title: 'Cookie preferences',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject non-essential',
            savePreferencesBtn: 'Save preferences',
            closeIconLabel: 'Close cookie preferences',
            serviceCounterLabel: 'Service|Services',
            sections: [
              {
                title: 'Your choices',
                description: `Choose which cookies Beetles may use. You can change this at any time from "Cookie settings" at the bottom of every page. ${policyLinks}`,
              },
              {
                title: 'Strictly necessary',
                description:
                  'Needed for the site to work and to remember your cookie choice. These are always on.',
                linkedCategory: 'necessary',
                cookieTable: {
                  caption: 'Strictly necessary cookies',
                  headers: { name: 'Cookie', purpose: 'Purpose', duration: 'Duration' },
                  body: [
                    {
                      name: 'beetles_consent',
                      purpose: 'Stores your cookie choices',
                      duration: '6 months',
                    },
                  ],
                },
              },
              {
                title: 'Analytics',
                description: analyticsDescription,
                linkedCategory: 'analytics',
                ...(GA_ID
                  ? {
                      cookieTable: {
                        caption: 'Analytics cookies',
                        headers: { name: 'Cookie', purpose: 'Purpose', duration: 'Duration' },
                        body: [
                          { name: '_ga, _ga_*', purpose: 'Google Analytics visitor and session IDs', duration: 'Up to 2 years' },
                        ],
                      },
                    }
                  : {}),
              },
              {
                title: 'Marketing',
                description: marketingDescription,
                linkedCategory: 'marketing',
              },
            ],
          },
        },
      },
    },
  })
}
