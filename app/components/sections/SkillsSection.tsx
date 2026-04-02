'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts'

const RADAR_DATA = [
  { subject: 'SQL', A: 88 },
  { subject: 'Power BI', A: 90 },
  { subject: 'Looker Studio', A: 88 },
  { subject: 'KNIME', A: 85 },
  { subject: 'Apps Script', A: 87 },
  { subject: 'Excel', A: 92 },
  { subject: 'Python', A: 75 },
  { subject: 'SharePoint', A: 83 },
]

const LANG_DATA = [
  { name: 'Excel/Sheets', level: 92, color: '#00D4FF' },
  { name: 'SQL', level: 88, color: '#00FF87' },
  { name: 'Power BI', level: 90, color: '#FFB800' },
  { name: 'Apps Script', level: 87, color: '#00D4FF' },
  { name: 'KNIME', level: 85, color: '#00FF87' },
  { name: 'Python', level: 75, color: '#FFB800' },
  { name: 'Looker Studio', level: 88, color: '#00D4FF' },
]

const KPIS = [
  { label: 'Years Experience', value: 3, suffix: '+', color: '#00D4FF' },
  { label: 'Tools & Platforms', value: 20, suffix: '+', color: '#00FF87' },
  { label: 'Efficiency Gain', value: 80, suffix: '%+', color: '#FFB800' },
  { label: 'Industries Served', value: 4, suffix: '', color: '#00FF87' },
]

function AnimatedCounter({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1800
    const steps = 60
    const increment = to / steps
    let current = 0
    const interval = setInterval(() => {
      current = Math.min(current + increment, to)
      setCount(Math.floor(current))
      if (current >= to) clearInterval(interval)
    }, duration / steps)
    return () => clearInterval(interval)
  }, [inView, to])

  return <span ref={ref}>{count}{suffix}</span>
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 font-mono text-xs">
        <div className="text-gray-400 mb-1">{label}</div>
        <div className="text-terminal-cyan font-bold">{payload[0].value}%</div>
      </div>
    )
  }
  return null
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-label mb-3">// SECTION_03</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
            Skills <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl">
            Proficiency metrics across BI tools, automation platforms, and data languages —
            built over 3+ years of hands-on delivery.
          </p>
        </motion.div>

        {/* KPI counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {KPIS.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="kpi-card"
            >
              <div className="font-mono text-xs text-gray-500 mb-2">{kpi.label}</div>
              <div className="font-display text-4xl font-bold" style={{ color: kpi.color }}>
                <AnimatedCounter to={kpi.value} suffix={kpi.suffix} />
              </div>
              <div className="mt-2 h-1 rounded-full bg-dark-600">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: kpi.color }}
                  initial={{ width: 0 }}
                  animate={inView ? { width: '80%' } : {}}
                  transition={{ delay: 0.6, duration: 1 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="font-mono text-xs text-gray-600 mb-1">RADAR_CHART</div>
                <h3 className="font-display text-lg font-bold">Tool Proficiency Matrix</h3>
              </div>
              <div className="w-2 h-2 rounded-full bg-terminal-cyan animate-pulse" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={RADAR_DATA} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid stroke="rgba(0,212,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#374151', fontSize: 9 }} />
                <Radar name="Proficiency" dataKey="A" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="font-mono text-xs text-gray-600 mb-1">BAR_CHART</div>
                <h3 className="font-display text-lg font-bold">Tool Proficiency Levels</h3>
              </div>
              <div className="w-2 h-2 rounded-full bg-terminal-green animate-pulse" />
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={LANG_DATA} layout="vertical" margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.06)" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#4b5563', fontSize: 10, fontFamily: 'JetBrains Mono' }} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11, fontFamily: 'JetBrains Mono' }} width={90} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,212,255,0.04)' }} />
                <Bar dataKey="level" radius={[0, 4, 4, 0]}>
                  {LANG_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Tool badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-8 glass-card p-6"
        >
          <div className="font-mono text-xs text-gray-600 mb-4">TECH_STACK // full toolkit</div>
          <div className="flex flex-wrap gap-2">
            {[
              'Power BI', 'Looker Studio', 'Looker', 'Google Data Studio',
              'SQL', 'Snowflake', 'PostgreSQL', 'Python',
              'Google Apps Script', 'KNIME', 'SharePoint Automation', 'Power Automate',
              'N8N', 'GHL', 'SAP Ariba', 'SAP HANA S/4',
              'Microsoft Excel', 'Google Workspace', 'Microsoft 365',
              'Notion', 'ClickUp', 'Slack', 'Zabbix',
              'Red Hat Linux', 'Windows Server', 'SCADA', 'Wireshark',
              'DAX', 'ETL Pipeline Design', 'Data Cleaning', 'SharePoint',
            ].map((tool, i) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.02 }}
                className="font-mono text-[11px] px-3 py-1 rounded-lg border border-white/8 text-gray-400 hover:border-terminal-cyan/30 hover:text-terminal-cyan transition-all cursor-default"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
