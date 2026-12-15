'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { setCursorLightConfig } from 'metal-fx'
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
import CommandMenu from './components/CommandMenu'

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [commandOpen, setCommandOpen] = useState(false)

  useEffect(() => {
    setCursorLightConfig({ cursor: false })
  }, [])

  return (
    <div className="min-h-screen bg-obsidian text-bone relative">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-bone focus:text-obsidian"
      >
        Skip to content
      </a>

      <Navbar onOpenCommandMenu={() => setCommandOpen(true)} />

      <main>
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

      <Footer />
      <FloatingDock />

      <CommandMenu
        open={commandOpen}
        onOpen={() => setCommandOpen(true)}
        onClose={() => setCommandOpen(false)}
      />
    </div>
  )
}
