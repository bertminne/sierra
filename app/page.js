'use client'
import { useReveal } from '@/hooks/useReveal'
import Nav from '@/components/Nav'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import OfferSection from '@/components/OfferSection'
import { GallerySection, MakersSection } from '@/components/GalleryMakers'
import EventsSection from '@/components/EventsSection'
import { InfoSection, InstaSection, Footer } from '@/components/InfoFooter'

export default function Home() {
  useReveal()

  return (
    <>
      <Nav />
      <HeroSection />

      {/* Strip */}
      <div className="strip">
        <div><span>Gentstraat 423 · </span><strong>Oostakker</strong></div>
        <div><span>Open </span><strong>Woensdag — Zaterdag</strong></div>
        <div><span>Opening </span><strong>September 2026</strong></div>
      </div>

      <AboutSection />
      <OfferSection />
      <GallerySection />
      <MakersSection />
      <EventsSection />
      <InfoSection />
      <InstaSection />
      <Footer />
    </>
  )
}
