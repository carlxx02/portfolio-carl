'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/app/components/Navigation'
import HeroSection from '@/app/components/sections/HeroSection'
import PipelinesSection from '@/app/components/sections/PipelinesSection'
import SkillsSection from '@/app/components/sections/SkillsSection'
import TimelineSection from '@/app/components/sections/TimelineSection'
import ContactSection from '@/app/components/sections/ContactSection'
import ChatWidget from '@/app/components/ChatWidget'
import RawModeToggle from '@/app/components/ui/RawModeToggle'
import { useTheme } from '@/app/components/providers/ThemeProvider'

export default function HomePage() {
  const { rawMode } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="flex items-center gap-3 font-mono text-terminal-cyan">
          <div className="w-2 h-2 rounded-full bg-terminal-cyan animate-pulse" />
          <span className="text-sm">INITIALIZING_SYSTEM...</span>
        </div>
      </div>
    )
  }

  return (
    <main className={`relative min-h-screen bg-dark-950 overflow-x-hidden ${rawMode ? 'raw-mode' : ''}`}>
      {/* Global grid background */}
      <div className="fixed inset-0 grid-bg opacity-100 pointer-events-none z-0" />
      
      {/* Ambient orbs */}
      <div className="fixed top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-terminal-cyan/5 blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-terminal-green/5 blur-[100px] pointer-events-none z-0" />

      <Navigation />
      
      <div className="relative z-10">
        <HeroSection />
        <PipelinesSection />
        <SkillsSection />
        <TimelineSection />
        <ContactSection />
      </div>

      <ChatWidget />
      <RawModeToggle />

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-gray-600">
            <span className="text-terminal-cyan">sys::</span>CARL_portfolio <span className="text-gray-700">v2.4.1</span>
          </div>
          <div className="font-mono text-xs text-gray-600">
            Built with Next.js · Supabase · Recharts · Framer Motion
          </div>
          <div className="font-mono text-xs text-gray-600">
            © 2025 Carl.. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
