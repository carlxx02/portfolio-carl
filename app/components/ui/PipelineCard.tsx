'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type PipelineColor = 'cyan' | 'green' | 'amber'

interface Pipeline {
  id: string
  title: string
  category: string
  tags: string[]
  color: PipelineColor
  input: { label: string; description: string; icon: string }
  process: { label: string; steps: string[]; icon: string }
  output: { label: string; description: string; icon: string }
  metrics: { label: string; value: string; delta: string }[]
}

const COLORS: Record<PipelineColor, { accent: string; muted: string; border: string; glow: string }> = {
  cyan: {
    accent: '#00D4FF',
    muted: 'rgba(0,212,255,0.1)',
    border: 'rgba(0,212,255,0.25)',
    glow: 'rgba(0,212,255,0.15)',
  },
  green: {
    accent: '#00FF87',
    muted: 'rgba(0,255,135,0.1)',
    border: 'rgba(0,255,135,0.25)',
    glow: 'rgba(0,255,135,0.15)',
  },
  amber: {
    accent: '#FFB800',
    muted: 'rgba(255,184,0,0.1)',
    border: 'rgba(255,184,0,0.25)',
    glow: 'rgba(255,184,0,0.15)',
  },
}

export default function PipelineCard({ pipeline }: { pipeline: Pipeline }) {
  const [expanded, setExpanded] = useState(false)
  const c = COLORS[pipeline.color]

  return (
    <motion.div
      className="w-[340px] md:w-[420px] rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(10, 15, 30, 0.85)',
        border: `1px solid ${c.border}`,
        boxShadow: expanded ? `0 0 40px ${c.glow}` : 'none',
      }}
      whileHover={{ scale: 1.01 }}
      onClick={() => setExpanded((p) => !p)}
      layout
    >
      {/* Top bar */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ background: c.muted, borderBottom: `1px solid ${c.border}` }}
      >
        <div>
          <div className="font-mono text-[10px] tracking-widest text-gray-500 mb-1">{pipeline.category}</div>
          <h3 className="font-display text-base font-bold" style={{ color: c.accent }}>
            {pipeline.title}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          className="text-gray-500 text-lg w-8 h-8 flex items-center justify-center"
        >
          ↓
        </motion.div>
      </div>

      {/* Pipeline diagram */}
      <div className="px-5 py-4">
        <div className="flex items-stretch gap-2">
          {/* INPUT */}
          <div
            className="flex-1 rounded-xl p-3"
            style={{ background: c.muted, border: `1px solid ${c.border}` }}
          >
            <div className="font-mono text-[9px] tracking-widest mb-2" style={{ color: c.accent }}>
              INPUT
            </div>
            <div className="text-xl mb-2">{pipeline.input.icon}</div>
            <div className="font-mono text-[10px] font-bold text-white mb-1">{pipeline.input.label}</div>
            <div className="text-xs text-gray-500 leading-relaxed line-clamp-3">{pipeline.input.description}</div>
          </div>

          {/* Arrow connector */}
          <div className="flex flex-col items-center justify-center gap-1 px-1 flex-shrink-0">
            <div className="w-px flex-1" style={{ background: c.border }} />
            <div className="font-mono text-xs" style={{ color: c.accent }}>→</div>
            <div className="w-px flex-1" style={{ background: c.border }} />
          </div>

          {/* PROCESS */}
          <div className="flex-1 rounded-xl p-3 bg-dark-700/60 border border-white/5">
            <div className="font-mono text-[9px] tracking-widest text-gray-500 mb-2">PROCESS</div>
            <div className="text-xl mb-2">{pipeline.process.icon}</div>
            <div className="font-mono text-[10px] font-bold text-gray-300 mb-2">{pipeline.process.label}</div>
            <div className="space-y-1">
              {pipeline.process.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-1.5 text-xs text-gray-600">
                  <span className="font-mono text-[9px]" style={{ color: c.accent }}>{i + 1}.</span>
                  <span className="leading-tight">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow connector */}
          <div className="flex flex-col items-center justify-center gap-1 px-1 flex-shrink-0">
            <div className="w-px flex-1" style={{ background: 'rgba(0,255,135,0.2)' }} />
            <div className="font-mono text-xs text-terminal-green">→</div>
            <div className="w-px flex-1" style={{ background: 'rgba(0,255,135,0.2)' }} />
          </div>

          {/* OUTPUT */}
          <div className="flex-1 rounded-xl p-3 bg-terminal-green/5 border border-terminal-green/20">
            <div className="font-mono text-[9px] tracking-widest text-terminal-green mb-2">OUTPUT</div>
            <div className="text-xl mb-2">{pipeline.output.icon}</div>
            <div className="font-mono text-[10px] font-bold text-white mb-1">{pipeline.output.label}</div>
            <div className="text-xs text-gray-500 leading-relaxed line-clamp-3">{pipeline.output.description}</div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {pipeline.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2 py-0.5 rounded border"
              style={{ borderColor: c.border, color: c.accent, background: c.muted }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Metrics (expandable) */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div
              className="px-5 py-4 border-t"
              style={{ borderColor: c.border, background: c.muted }}
            >
              <div className="font-mono text-[10px] tracking-widest text-gray-500 mb-3">
                IMPACT_METRICS
              </div>
              <div className="grid grid-cols-3 gap-3">
                {pipeline.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div
                      className="font-display text-2xl font-bold"
                      style={{ color: c.accent }}
                    >
                      {m.value}
                    </div>
                    <div className="font-mono text-[9px] text-terminal-green">{m.delta}</div>
                    <div className="font-mono text-[9px] text-gray-600 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expand hint */}
      {!expanded && (
        <div className="px-5 pb-4">
          <div className="font-mono text-[10px] text-gray-600 text-center">
            ↓ CLICK TO VIEW IMPACT METRICS
          </div>
        </div>
      )}
    </motion.div>
  )
}
