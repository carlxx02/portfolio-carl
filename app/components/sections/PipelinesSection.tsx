'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import PipelineCard from '@/app/components/ui/PipelineCard'

export const PIPELINES = [
  {
    id: 'p1',
    title: 'Financial Workflow Automation',
    category: 'Finance & Accounting',
    tags: ['KNIME', 'SAP Ariba', 'Google Sheets', 'SAP HANA S/4'],
    color: 'cyan' as const,
    input: {
      label: 'MANUAL FINANCE DATA',
      description: 'Finance team processing invoices manually across SAP Ariba, Excel, and Google Sheets. High error rate and slow monthly close cycles.',
      icon: '📋',
    },
    process: {
      label: 'KNIME ETL PIPELINE',
      steps: ['Multi-source data extraction', 'KNIME workflow automation', 'SAP HANA S/4 integration', 'Google Sheets auto-write'],
      icon: '⚙️',
    },
    output: {
      label: 'AUTOMATED REPORTS',
      description: 'Fully automated financial workflows. 80%+ efficiency improvement. Faster monthly close and accelerated client report delivery.',
      icon: '✅',
    },
    metrics: [
      { label: 'Efficiency Gain', value: '80%+', delta: '↑ 80%' },
      { label: 'Manual Steps', value: '~0', delta: '↓ 100%' },
      { label: 'Close Cycle', value: 'Faster', delta: '↓ Lag' },
    ],
  },
  {
    id: 'p2',
    title: 'Looker Studio Finance Dashboard',
    category: 'BI & Dashboards',
    tags: ['Looker Studio', 'SQL', 'Finance', 'SLA Monitoring'],
    color: 'green' as const,
    input: {
      label: 'SILOED FINANCE DATA',
      description: 'Invoice status, payment aging, and SLA metrics scattered across spreadsheets. No real-time visibility for finance or operations teams.',
      icon: '📄',
    },
    process: {
      label: 'DATA MODELING',
      steps: ['SQL data extraction', 'Variance & trend analysis', 'Looker Studio data source setup', 'Dashboard design & publish'],
      icon: '🔧',
    },
    output: {
      label: 'LIVE DASHBOARD',
      description: 'Real-time dashboard tracking invoice status, payment aging, and SLA compliance. Teams self-serve their own data.',
      icon: '📊',
    },
    metrics: [
      { label: 'Visibility', value: 'Live', delta: '↑ Real-time' },
      { label: 'Ad-hoc Requests', value: '↓ 60%', delta: '↓ 60%' },
      { label: 'SLA Tracking', value: '100%', delta: '+100%' },
    ],
  },
  {
    id: 'p3',
    title: 'Power BI KPI Monitoring',
    category: 'Business Intelligence',
    tags: ['Power BI', 'Google Apps Script', 'KPI', 'Operations'],
    color: 'amber' as const,
    input: {
      label: 'SCATTERED KPI DATA',
      description: 'Leadership had no consolidated view of operational KPIs. Reporting was manual, delayed, and inconsistent across teams.',
      icon: '🌐',
    },
    process: {
      label: 'AUTOMATION + BI',
      steps: ['Google Apps Script connectors', 'Power BI data modeling', 'DAX measure development', 'Live refresh pipeline'],
      icon: '🏗️',
    },
    output: {
      label: 'EXECUTIVE DASHBOARD',
      description: 'Real-time Power BI dashboard giving leadership instant visibility into operational KPIs with self-serve capability.',
      icon: '📈',
    },
    metrics: [
      { label: 'Report Delay', value: '0 min', delta: '↓ 100%' },
      { label: 'Data Freshness', value: 'Live', delta: '↑ Real-time' },
      { label: 'Self-serve', value: '✓', delta: '+Enabled' },
    ],
  },
  {
    id: 'p4',
    title: 'SharePoint Ticket & QA/QC System',
    category: 'Operations Automation',
    tags: ['SharePoint', 'Automation', 'QA/QC', 'Workflows'],
    color: 'cyan' as const,
    input: {
      label: 'MANUAL EXCEL TRACKER',
      description: 'Company-wide support tickets and QA/QC tracking managed through scattered Excel sheets. No accountability, no automation, no audit trail.',
      icon: '📂',
    },
    process: {
      label: 'SHAREPOINT BUILD',
      steps: ['Requirements gathering', 'SharePoint list & form design', 'Automated workflow triggers', 'Notification & escalation rules'],
      icon: '🧠',
    },
    output: {
      label: 'AUTOMATED SYSTEM',
      description: 'Full SharePoint-based ticket system and QA/QC tracker replacing all manual Excel workflows. Trackable, scalable, and automated.',
      icon: '🎯',
    },
    metrics: [
      { label: 'Excel Workflows', value: '0', delta: '↓ 100%' },
      { label: 'Accountability', value: '✓', delta: '+Full' },
      { label: 'Audit Trail', value: '✓', delta: '+Enabled' },
    ],
  },
]

export default function PipelinesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <section id="pipelines" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-label mb-3">// SECTION_02</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
            Case Studies as{' '}
            <span className="gradient-text">Data Pipelines</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl">
            Each project modeled as an end-to-end data pipeline — showing the raw problem,
            the transformation engine, and the measurable business output.
          </p>
          <div className="flex items-center gap-4 mt-6 font-mono text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded border border-terminal-cyan/40 bg-terminal-cyan/10" />INPUT
            </span>
            <div className="pipeline-connector w-12" />
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded border border-gray-500/40 bg-gray-500/10" />PROCESS
            </span>
            <div className="pipeline-connector w-12" />
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded border border-terminal-green/40 bg-terminal-green/10" />OUTPUT
            </span>
          </div>
        </motion.div>

        <div ref={scrollRef} className="flex gap-6 overflow-x-auto pb-6 no-scrollbar snap-x snap-mandatory">
          {PIPELINES.map((pipeline, i) => (
            <motion.div
              key={pipeline.id}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="flex-shrink-0 snap-center"
            >
              <PipelineCard pipeline={pipeline} />
            </motion.div>
          ))}
        </div>
        <div className="flex items-center gap-3 mt-4 font-mono text-xs text-gray-600">
          <span>←</span><span>DRAG TO EXPLORE PIPELINES</span><span>→</span>
        </div>
      </div>
    </section>
  )
}
