import Countdown from '@/components/Countdown'
import CursorLight from '@/components/CursorLight'
import Footer from '@/components/Footer'
import GrainOverlay from '@/components/GrainOverlay'
import Hero from '@/components/Hero'
import HudFrame from '@/components/HudFrame'
import KonamiBrief from '@/components/KonamiBrief'
import SocialRail from '@/components/SocialRail'

export default function Page() {
  return (
    <main className="bg-field vignette relative min-h-screen overflow-hidden">
      <CursorLight />
      <GrainOverlay />
      <div className="scanlines" aria-hidden />

      <HudFrame />

      <Hero />
      <Countdown />
      <SocialRail />
      <Footer />

      <KonamiBrief />
    </main>
  )
}
