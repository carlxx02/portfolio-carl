'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/app/components/providers/ThemeProvider'

export default function RawModeToggle() {
  const { rawMode, toggleRaw } = useTheme()

  return (
    <motion.button
      onClick={toggleRaw}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-3 py-2 rounded-xl font-mono text-xs transition-all"
      style={{
        background: rawMode ? 'rgba(0,255,135,0.1)' : 'rgba(10,15,30,0.8)',
        border: rawMode ? '1px solid rgba(0,255,135,0.4)' : '1px solid rgba(255,255,255,0.08)',
        color: rawMode ? '#00FF87' : '#4b5563',
        backdropFilter: 'blur(10px)',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      title="Toggle raw data mode"
    >
      <span>{rawMode ? '█' : '▒'}</span>
      <span>{rawMode ? 'RAW_ON' : 'RAW_OFF'}</span>
    </motion.button>
  )
}
