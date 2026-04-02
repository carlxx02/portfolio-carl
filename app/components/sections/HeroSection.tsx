'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import HeroViz from '@/app/components/ui/HeroViz'
import FloatingKPI from '@/app/components/ui/FloatingKPI'

const TYPING_SEQUENCES = [
  'Automate_Workflows_&_Save_Hours...',
  'Build_BI_Dashboards_That_Drive_Decisions...',
  'Design_ETL_Pipelines_with_KNIME_&_SQL...',
  'Transform_Raw_Data_→_Actionable_Insights...',
]

const KPI_CARDS = [
  { label: 'Reporting Efficiency Gain', value: '80%+', color: 'cyan', icon: '⚡' },
  { label: 'Dashboards Built', value: '10+', color: 'green', icon: '📊' },
  { label: 'Years Experience', value: '3+', color: 'amber', icon: '🗓️' },
  { label: 'Tools in Arsenal', value: '20+', color: 'green', icon: '🛠️' },
]

function TerminalTyping() {
  const [seqIdx, setSeqIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const target = TYPING_SEQUENCES[seqIdx]

    if (paused) {
      timeoutRef.current = setTimeout(() => {
        setPaused(false)
        setDeleting(true)
      }, 2200)
      return
    }

    if (!deleting && displayed.length < target.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(target.slice(0, displayed.length + 1))
      }, 55)
    } else if (!deleting && displayed.length === target.length) {
      setPaused(true)
    } else if (deleting && displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed((p) => p.slice(0, -1))
      }, 28)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setSeqIdx((p) => (p + 1) % TYPING_SEQUENCES.length)
    }

    return () => clearTimeout(timeoutRef.current)
  }, [displayed, deleting, paused, seqIdx])

  return (
    <div className="flex items-center gap-2 font-mono text-sm md:text-base lg:text-lg">
      <span className="text-terminal-green">{'>'}</span>
      <span className="text-terminal-cyan">Executing</span>
      <span className="text-gray-500">:</span>
      <span className="text-white">{displayed}</span>
      <span className="w-2 h-5 bg-terminal-cyan animate-[blink_1s_step-end_infinite] inline-block ml-0.5" />
    </div>
  )
}

export default function HeroSection() {
  const [systemReady, setSystemReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setSystemReady(true), 800)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[80vh]">
          {/* LEFT — Profile + Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col gap-8"
          >
            {/* System boot header */}
            <div className="glass-card p-4 font-mono text-xs space-y-1">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-terminal-green">●</span>
                <span>SYSTEM BOOT — v2.4.1</span>
                <span className="ml-auto text-gray-700">
                  {new Date().toISOString().slice(0, 10)}
                </span>
              </div>
              <div className="text-gray-700">
                {'>'} loading modules: [analytics] [automation] [visualization]
              </div>
              <div className={`text-terminal-green transition-opacity duration-700 ${systemReady ? 'opacity-100' : 'opacity-0'}`}>
                {'>'} all systems operational ✓
              </div>
            </div>

            {/* Profile + Headshot */}
            <div className="flex items-center gap-6">
              {/* Headshot placeholder */}
              <div className="relative flex-shrink-0">
                <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-2xl border-2 border-terminal-cyan/30 overflow-hidden relative">
                  {/* Animated placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                    <div className="text-5xl lg:text-6xl select-none">👤</div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                </div>
                {/* Status dot */}
                <div className="absolute -bottom-1 -right-1 flex items-center gap-1.5 bg-dark-900 border border-dark-600 rounded-full px-2 py-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
                  <span className="font-mono text-[9px] text-terminal-green">AVAILABLE</span>
                </div>
              </div>

              <div>
                <motion.h1
                  className="font-display text-3xl lg:text-4xl font-bold tracking-tight leading-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  Carlito Mendoza.
                </motion.h1>
                <motion.p
                  className="text-gray-400 mt-1 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  VA • Data & BI Analyst • Automation Specialist
                </motion.p>
                <div className="flex gap-2 mt-3 flex-wrap">
                  {['Power BI', 'SQL', 'KNIME', 'Apps Script'].map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="font-mono text-[10px] px-2 py-0.5 rounded border border-terminal-cyan/20 text-terminal-cyan bg-terminal-cyan/5"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Terminal typing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="glass-card p-5 relative overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                </div>
                <span className="font-mono text-xs text-gray-600 ml-2">terminal — zsh</span>
              </div>
              <div className="space-y-2 font-mono text-sm">
                <div className="text-gray-600 text-xs">last login: {new Date().toDateString()}</div>
                <TerminalTyping />
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#pipelines" className="btn-primary flex items-center gap-2">
                <span>▶</span> View Case Pipelines
              </a>
              <a href="#contact" className="btn-primary flex items-center gap-2" style={{ borderColor: 'rgba(0,255,135,0.5)', color: '#00FF87' }}>
                <span>⚡</span> Run Automation Demo
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
                <span>↓</span> View Resume
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT — Data Viz + Floating KPIs */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            {/* Animated background viz */}
            <HeroViz />

            {/* Floating KPI cards */}
            {KPI_CARDS.map((card, i) => (
              <FloatingKPI key={card.label} card={card} index={i} />
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-gray-600">SCROLL TO EXPLORE</span>
          <div className="w-px h-12 bg-gradient-to-b from-terminal-cyan/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}
