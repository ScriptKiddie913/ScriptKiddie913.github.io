'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { setCursorLightConfig } from 'metal-fx'
import BackgroundBackdrop from './components/BackgroundBackdrop'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import TechMarquee from './components/TechMarquee'
import AboutSection from './components/AboutSection'
import WorkSection from './components/WorkSection'
import ExperienceSection from './components/ExperienceSection'
import StackSection from './components/StackSection'
import CredentialsSection from './components/CredentialsSection'
import PrinciplesSection from './components/PrinciplesSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import FloatingDock from './components/FloatingDock'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setCursorLightConfig({ cursor: false })
  }, [])

  return (
    <>
      <div className="min-h-screen text-bone relative isolate overflow-x-clip">
        <BackgroundBackdrop />

        <AnimatePresence>
          {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>

        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-bone focus:text-obsidian"
        >
          Skip to content
        </a>

        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <TechMarquee />
          <AboutSection />
          <WorkSection />
          <ExperienceSection />
          <StackSection />
          <CredentialsSection />
          <PrinciplesSection />
          <ContactSection />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>

      <FloatingDock />
    </>
  )
}
