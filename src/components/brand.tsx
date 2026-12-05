import type { ReactNode } from 'react'
import appleSmall from '../assets/figma/apple-small.svg'
import apple from '../assets/figma/apple.svg'
import beetlesWordmark from '../assets/figma/beetles-wordmark.svg'
import googleG from '../assets/figma/google-g.svg'
import googleMask from '../assets/figma/google-mask.svg'
import gplayG48 from '../assets/figma/gplay-g48.svg'
import gplayG66 from '../assets/figma/gplay-g66.svg'
import gplayG80 from '../assets/figma/gplay-g80.svg'
import gplayG90 from '../assets/figma/gplay-g90.svg'
import iconGroup from '../assets/figma/icon-group.svg'
import iconGroupFill from '../assets/figma/icon-group-fill.svg'
import iconPlate from '../assets/figma/icon-vector-b.svg'
import iconPlateShade from '../assets/figma/icon-vector-c.svg'
import { APP_STORE_URL } from '../lib/links'

/** Beetles app icon + wordmark, composed from the Figma layers (node 1059:3487). */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo-icon" aria-hidden="true">
        <span className="logo-icon__source">
          <img className="logo-icon__plate" src={iconPlate} alt="" />
          <img className="logo-icon__plate" src={iconPlateShade} alt="" />
          <span className="logo-icon__glow">
            <img src={iconGroup} alt="" />
          </span>
          <img className="logo-icon__beetle" src={iconGroupFill} alt="" />
        </span>
      </span>
      <img className="logo-wordmark" src={beetlesWordmark} alt="Beetles" width={141.6} height={36.6} />
    </span>
  )
}

export function GetAppButton() {
  return (
    <a className="btn btn-honey btn-sm" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
      <span>Get the app</span>
      <span className="sr-only"> (opens in a new tab)</span>
      <img src={appleSmall} alt="" width={17.652} height={21.686} />
    </a>
  )
}

export function AppStoreButton() {
  return (
    <a
      className="btn btn-ink btn-lg"
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={apple} alt="" width={31.652} height={38.885} />
      <span>Available on App Store</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function AndroidSoonButton({ icon = 'play' }: { icon?: 'play' | 'google' }) {
  return (
    <span className="btn btn-ghost btn-lg is-soon">
      {icon === 'play' ? <GooglePlayIcon /> : <GoogleIcon />}
      <span>Android, coming soon</span>
    </span>
  )
}

/** Google Play mark (hero), rebuilt from its four Figma path groups. */
function GooglePlayIcon() {
  return (
    <span className="gplay-icon" aria-hidden="true">
      <span className="gplay-icon__flip">
        <img src={gplayG48} alt="" style={{ left: 0, top: 0.38, width: 15.205, height: 28.784 }} />
        <img src={gplayG66} alt="" style={{ left: 15.21, top: 9.86, width: 11.953, height: 9.823 }} />
        <img src={gplayG80} alt="" style={{ left: 0.55, top: 0, width: 19.627, height: 14.77 }} />
        <img src={gplayG90} alt="" style={{ left: 0.55, top: 14.77, width: 19.627, height: 14.765 }} />
      </span>
    </span>
  )
}

/** Google "G" (final CTA): soft colour fill masked by the G outline. */
function GoogleIcon() {
  return (
    <span className="google-icon" aria-hidden="true">
      <img src={googleG} alt="" style={{ maskImage: `url("${googleMask}")`, WebkitMaskImage: `url("${googleMask}")` }} />
    </span>
  )
}

export function Pill({
  children,
  tone = 'stone',
}: {
  children: ReactNode
  tone?: 'stone' | 'coral' | 'honey' | 'white'
}) {
  return <span className={`pill pill-${tone}`}>{children}</span>
}
