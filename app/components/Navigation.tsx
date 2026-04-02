'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '@/app/components/providers/ThemeProvider'

const navLinks = [
  { label: 'PIPELINES', href: '#pipelines' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { darkMode, toggleDark, rawMode, toggleRaw } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-dark-950/90 backdrop-blur-xl border-b border-white/5' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg border border-terminal-cyan/40 flex items-center justify-center relative overflow-hidden">
            <span className="font-mono text-xs font-bold text-terminal-cyan z-10">CI</span>
            <div className="absolute inset-0 bg-terminal-cyan/10 group-hover:bg-terminal-cyan/20 transition-colors" />
          </div>
          <div className="font-mono text-sm hidden sm:block">
            <span className="text-terminal-cyan">Carlito</span>
            <span className="text-gray-500">.</span>
            <span className="text-terminal-green">Mendoza</span>
            <span className="text-gray-600">@data</span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-widest text-gray-500 hover:text-terminal-cyan transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-terminal-cyan group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Raw mode toggle */}
          <button
            onClick={toggleRaw}
            className={`hidden sm:flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded border transition-all ${
              rawMode
                ? 'border-terminal-green/50 text-terminal-green bg-terminal-green/10'
                : 'border-white/10 text-gray-500 hover:border-white/20 hover:text-gray-400'
            }`}
            title="Toggle raw data mode"
          >
            <span>{rawMode ? '⬛' : '⬜'}</span>
            <span>RAW</span>
          </button>

          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all"
            title="Toggle dark mode"
          >
            {darkMode ? '☀' : '◐'}
          </button>

          {/* Resume button */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex btn-primary items-center gap-2 text-xs"
          >
            <span>↓</span> RESUME
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          >
            <span className={`w-5 h-px bg-gray-400 transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-px bg-gray-400 transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-px bg-gray-400 transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-dark-900/95 backdrop-blur-xl border-b border-white/5"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-sm text-gray-400 hover:text-terminal-cyan transition-colors"
                >
                  <span className="text-terminal-cyan mr-2">›</span>{link.label}
                </a>
              ))}
              <div className="flex gap-3 pt-2 border-t border-white/5">
                <button
                  onClick={toggleRaw}
                  className={`flex-1 font-mono text-xs py-2 rounded border transition-all ${
                    rawMode ? 'border-terminal-green/50 text-terminal-green' : 'border-white/10 text-gray-500'
                  }`}
                >
                  RAW MODE
                </button>
                <a href="/resume.pdf" target="_blank" className="flex-1 btn-primary text-center text-xs">
                  ↓ RESUME
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
