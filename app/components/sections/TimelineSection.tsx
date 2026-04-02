'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const EXPERIENCE = [
  {
    id: 'e1',
    role: 'Data Analyst — Innovation Product Group',
    company: 'Asti Business Services Inc.',
    period: 'Feb 2026 — Present',
    type: 'Full-time',
    location: 'Remote · Pampanga, PH',
    color: '#00D4FF',
    highlights: [
      'Built Google Apps Script-powered web apps and automation tools, cutting repetitive manual tasks and enabling non-technical team members to self-serve data needs',
      'Developed Power BI dashboards for real-time KPI monitoring, giving leadership instant visibility into operational performance',
      'Optimized data processing pipelines across multiple source systems, reducing data refresh time and improving reliability of downstream reports',
      'Coordinated data integrations across platforms, enforcing data quality and consistency for client-facing deliverables',
    ],
    tools: ['Power BI', 'Google Apps Script', 'ETL Pipelines', 'Data Integration'],
    metric: '↑ Real-time KPI visibility',
  },
  {
    id: 'e2',
    role: 'Accounting Assistant (Analyst)',
    company: 'Asti Business Services Inc.',
    period: 'Feb 2025 — Feb 2026',
    type: 'Full-time',
    location: 'Remote · Pampanga, PH',
    color: '#00FF87',
    highlights: [
      'Automated financial data workflows using KNIME, SAP Ariba, SAP HANA S/4, Excel, and Google Sheets — eliminating manual steps and significantly reducing processing errors',
      'Built Looker Studio dashboards tracking invoice status, payment aging, and SLA compliance, giving finance and operations teams real-time visibility',
      'Conducted variance, trend, and billing analyses that surfaced discrepancies and supported data-driven financial decisions',
      'Improved end-to-end reporting efficiency by over 80%, enabling faster monthly close cycles and accelerating delivery of client reports',
    ],
    tools: ['KNIME', 'SAP Ariba', 'SAP HANA S/4', 'Looker Studio', 'Google Sheets', 'Excel'],
    metric: '↑ 80% reporting efficiency',
  },
  {
    id: 'e3',
    role: 'Data Analyst — Business Intelligence',
    company: 'Asti Business Services Inc.',
    period: 'Oct 2024 — Feb 2025',
    type: 'Full-time',
    location: 'Remote · Pampanga, PH',
    color: '#FFB800',
    highlights: [
      'Extracted, cleaned, and modeled data using Snowflake SQL, KNIME, and Python to support business intelligence reporting across multiple departments',
      'Developed self-service Looker dashboards aligned to stakeholder requirements, reducing ad-hoc data requests by empowering teams to find their own answers',
      'Analyzed customer acquisition, churn, and campaign data to deliver actionable insights that informed strategic planning',
      'Acted as analytics SME — translating business questions into dashboard logic, data models, and clear visual reports',
    ],
    tools: ['Snowflake SQL', 'KNIME', 'Python', 'Looker', 'Data Modeling'],
    metric: '↓ Ad-hoc requests via self-serve',
  },
  {
    id: 'e4',
    role: 'Technical Support Specialist',
    company: 'NTA Energy Solutions Corporation',
    period: 'Feb 2024 — Sep 2024',
    type: 'Full-time',
    location: 'On-site · Philippines',
    color: '#00D4FF',
    highlights: [
      'Performed root-cause analysis on SCADA system incidents using Wireshark, protocol analysis (DNP3, Modbus, IEC-61850), and PostgreSQL data — resolving issues across nationwide client sites',
      'Built a company-wide SharePoint-based Support Ticket System and QA/QC Tracker from scratch, replacing manual Excel workflows with an automated, trackable, and scalable platform',
      'Delivered competitive protocol analysis and technical reports to support product positioning and integration decisions',
    ],
    tools: ['SCADA', 'Wireshark', 'PostgreSQL', 'SharePoint', 'DNP3', 'Modbus'],
    metric: '100% Excel workflow replacement',
  },
  {
    id: 'e5',
    role: 'Cadet Engineer',
    company: 'Ibiden Philippines',
    period: 'Jul 2023 — Jan 2024',
    type: 'Full-time',
    location: 'On-site · Philippines',
    color: '#00FF87',
    highlights: [
      'Resolved software, hardware, and network support tickets through systematic root-cause analysis',
      'Migrated data systems from Windows Server to Red Hat Linux with zero data loss',
      'Deployed Zabbix (SNMP) real-time monitoring, enabling proactive detection of infrastructure issues',
    ],
    tools: ['Red Hat Linux', 'Windows Server', 'Zabbix', 'SNMP', 'Network Support'],
    metric: 'Zero data loss migration',
  },
]

export default function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [expanded, setExpanded] = useState<string | null>('e1')

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col md:flex-row md:items-end gap-6"
        >
          <div className="flex-1">
            <div className="section-label mb-3">// SECTION_04</div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
              Experience <span className="gradient-text">Timeline</span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl">
              3+ years across BI, finance automation, SCADA systems, and data engineering at Asti Business Services and beyond.
            </p>
          </div>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 self-start md:self-auto flex-shrink-0">
            <span>↓</span> Download Resume
          </a>
        </motion.div>

        <div className="relative pl-12">
          <motion.div
            className="absolute left-5 top-0 w-px"
            style={{ background: 'linear-gradient(180deg, rgba(0,212,255,0.5), rgba(0,212,255,0.1), transparent)' }}
            initial={{ height: 0 }}
            animate={inView ? { height: '100%' } : {}}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          />

          <div className="space-y-6">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="relative"
              >
                <div className="absolute -left-7 top-6 w-4 h-4 rounded-full border-2 z-10 flex items-center justify-center" style={{ borderColor: exp.color, background: '#030712' }}>
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: exp.color }} />
                </div>

                <button onClick={() => setExpanded(expanded === exp.id ? null : exp.id)} className="w-full text-left">
                  <div className="glass-card-hover p-5 w-full" style={{ borderColor: expanded === exp.id ? exp.color + '50' : undefined, boxShadow: expanded === exp.id ? `0 0 30px ${exp.color}15` : undefined }}>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <h3 className="font-display text-lg font-bold text-white">{exp.role}</h3>
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded" style={{ background: exp.color + '15', color: exp.color, border: `1px solid ${exp.color}30` }}>{exp.type}</span>
                        </div>
                        <div className="flex items-center gap-4 flex-wrap">
                          <span className="font-mono text-sm font-medium" style={{ color: exp.color }}>{exp.company}</span>
                          <span className="text-xs text-gray-500">{exp.period}</span>
                          <span className="text-xs text-gray-600">{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="font-mono text-xs text-terminal-green">{exp.metric}</div>
                        <motion.span animate={{ rotate: expanded === exp.id ? 180 : 0 }} className="text-gray-500 text-lg">↓</motion.span>
                      </div>
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {expanded === exp.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-0 mt-1 rounded-xl p-5" style={{ background: exp.color + '07', border: `1px solid ${exp.color}20` }}>
                        <div className="space-y-3 mb-5">
                          {exp.highlights.map((h, j) => (
                            <motion.div key={j} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: j * 0.05 }} className="flex gap-3">
                              <span className="font-mono text-xs mt-0.5 flex-shrink-0" style={{ color: exp.color }}>▸</span>
                              <span className="text-sm text-gray-300 leading-relaxed">{h}</span>
                            </motion.div>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                          {exp.tools.map((tool) => (
                            <span key={tool} className="font-mono text-[10px] px-2 py-0.5 rounded" style={{ background: exp.color + '10', color: exp.color, border: `1px solid ${exp.color}25` }}>{tool}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
