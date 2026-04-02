'use client'

import { motion } from 'framer-motion'

interface KPICard {
  label: string
  value: string
  color: 'cyan' | 'green' | 'amber'
  icon: string
}

const POSITIONS = [
  { top: '10%', left: '-5%' },
  { top: '25%', right: '-5%' },
  { bottom: '30%', left: '-8%' },
  { bottom: '12%', right: '-5%' },
]

const COLOR_MAP = {
  cyan: { text: '#00D4FF', border: 'rgba(0,212,255,0.3)', bg: 'rgba(0,212,255,0.07)' },
  green: { text: '#00FF87', border: 'rgba(0,255,135,0.3)', bg: 'rgba(0,255,135,0.07)' },
  amber: { text: '#FFB800', border: 'rgba(255,184,0,0.3)', bg: 'rgba(255,184,0,0.07)' },
}

const FLOAT_VARIANTS = [
  { duration: 5.5, delay: 0 },
  { duration: 7, delay: 1 },
  { duration: 6, delay: 0.5 },
  { duration: 5, delay: 1.5 },
]

export default function FloatingKPI({ card, index }: { card: KPICard; index: number }) {
  const pos = POSITIONS[index]
  const color = COLOR_MAP[card.color]
  const float = FLOAT_VARIANTS[index]

  return (
    <motion.div
      className="absolute z-10 pointer-events-none"
      style={{ ...pos }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -12, 0],
      }}
      transition={{
        opacity: { delay: 1.2 + index * 0.2, duration: 0.5 },
        scale: { delay: 1.2 + index * 0.2, duration: 0.5 },
        y: {
          delay: float.delay,
          duration: float.duration,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
    >
      <div
        className="rounded-xl px-4 py-3 backdrop-blur-xl border min-w-[140px]"
        style={{
          background: color.bg,
          borderColor: color.border,
          boxShadow: `0 0 20px ${color.bg}`,
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lg">{card.icon}</span>
          <span className="font-mono text-xs text-gray-500 leading-tight">{card.label}</span>
        </div>
        <div
          className="font-display text-2xl font-bold tracking-tight"
          style={{ color: color.text }}
        >
          {card.value}
        </div>
        {/* Tiny sparkline */}
        <div className="mt-2 flex items-end gap-0.5 h-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${Math.random() * 100}%`,
                background: color.text,
                opacity: 0.4 + (i / 8) * 0.6,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
