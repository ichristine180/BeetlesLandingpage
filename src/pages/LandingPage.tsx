import { FinalCta } from '../sections/FinalCta'
import { Hero } from '../sections/Hero'
import { MutualMatch } from '../sections/MutualMatch'
import { Premium } from '../sections/Premium'
import { RealLife } from '../sections/RealLife'
import { SmallPosts } from '../sections/SmallPosts'
import { Steps } from '../sections/Steps'
import { TwoWays } from '../sections/TwoWays'
import { WordBand } from '../sections/WordBand'

export function LandingPage() {
  return (
    <main id="top" tabIndex={-1}>
      <Hero />
      <WordBand />
      <TwoWays />
      <MutualMatch />
      <SmallPosts />
      <RealLife />
      <Steps />
      <Premium />
      <FinalCta />
    </main>
  )
}
