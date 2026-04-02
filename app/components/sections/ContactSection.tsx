'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { createClient } from '@/app/lib/supabase/client'

const SERVICE_OPTIONS = [
  { value: 'data-analysis', label: '📊 Hire for Data Analysis', desc: 'Dashboards, reporting, BI' },
  { value: 'automation', label: '⚡ Hire for Automation', desc: 'Workflows, ETL, scripting' },
  { value: 'dashboard', label: '🎨 Hire for Dashboard Design', desc: 'Power BI, Tableau, Looker' },
  { value: 'consulting', label: '🧠 Data Strategy Consulting', desc: 'Architecture & roadmap' },
  { value: 'other', label: '💬 General Inquiry', desc: 'Something else' },
]

type FormState = 'idle' | 'loading' | 'success' | 'error'

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [service, setService] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [formState, setFormState] = useState<FormState>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!service || !name || !email || !message) {
      setError('All fields required.')
      return
    }
    setFormState('loading')
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service, name, email, message }),
      })
      if (!res.ok) throw new Error('Submission failed')
      setFormState('success')
    } catch {
      setFormState('error')
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-label mb-3">// SECTION_05</div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
            Start a{' '}
            <span className="gradient-text">Pipeline</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl">
            Tell me about your data challenge. I'll respond within 24 hours with a proposed approach.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left — form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <AnimatePresence mode="wait">
              {formState === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-10 flex flex-col items-center justify-center text-center min-h-[400px]"
                  style={{ borderColor: 'rgba(0,255,135,0.4)', boxShadow: '0 0 40px rgba(0,255,135,0.1)' }}
                >
                  {/* Success animation */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-full border-2 border-terminal-green flex items-center justify-center text-4xl">
                      ✓
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-terminal-green/30 animate-ping" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-terminal-green mb-2">
                    Pipeline Initiated!
                  </h3>
                  <p className="text-gray-400 mb-2">Your message has been received.</p>
                  <p className="font-mono text-xs text-gray-600">
                    Expected response: <span className="text-terminal-cyan">within 24h</span>
                  </p>
                  <button
                    onClick={() => {
                      setFormState('idle')
                      setService(''); setName(''); setEmail(''); setMessage('')
                    }}
                    className="mt-6 btn-secondary text-sm"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass-card p-6 space-y-5"
                >
                  {/* Service selector */}
                  <div>
                    <label className="font-mono text-xs text-gray-500 mb-2 block">
                      SELECT_SERVICE *
                    </label>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {SERVICE_OPTIONS.map((opt) => (
                        <button
                          type="button"
                          key={opt.value}
                          onClick={() => setService(opt.value)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            service === opt.value
                              ? 'border-terminal-cyan/60 bg-terminal-cyan/10'
                              : 'border-white/8 bg-dark-800/50 hover:border-white/15'
                          }`}
                        >
                          <div className="text-sm mb-0.5">{opt.label}</div>
                          <div className="font-mono text-[10px] text-gray-600">{opt.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { id: 'name', label: 'FULL_NAME *', value: name, setter: setName, placeholder: 'John Doe', type: 'text' },
                      { id: 'email', label: 'EMAIL_ADDRESS *', value: email, setter: setEmail, placeholder: 'john@company.com', type: 'email' },
                    ].map((field) => (
                      <div key={field.id}>
                        <label htmlFor={field.id} className="font-mono text-xs text-gray-500 mb-2 block">
                          {field.label}
                        </label>
                        <input
                          id={field.id}
                          type={field.type}
                          value={field.value}
                          onChange={(e) => field.setter(e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-2.5 rounded-lg bg-dark-800/80 border border-white/10 text-sm text-gray-200 placeholder-gray-700 focus:outline-none focus:border-terminal-cyan/50 transition-colors font-mono"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="font-mono text-xs text-gray-500 mb-2 block">
                      DESCRIBE_YOUR_CHALLENGE *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your data problem, current stack, and what outcome you're looking for..."
                      className="w-full px-4 py-3 rounded-lg bg-dark-800/80 border border-white/10 text-sm text-gray-200 placeholder-gray-700 focus:outline-none focus:border-terminal-cyan/50 transition-colors resize-none font-body"
                    />
                  </div>

                  {error && (
                    <div className="font-mono text-xs text-terminal-red border border-terminal-red/30 bg-terminal-red/10 rounded-lg px-4 py-2">
                      ⚠ {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formState === 'loading'}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3"
                  >
                    {formState === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border border-terminal-cyan/40 border-t-terminal-cyan rounded-full animate-spin" />
                        PROCESSING...
                      </>
                    ) : (
                      <>
                        <span>▶</span> INITIALIZE_PIPELINE
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right — contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Availability */}
            <div className="glass-card p-5" style={{ borderColor: 'rgba(0,255,135,0.25)' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-terminal-green animate-pulse" />
                <span className="font-mono text-sm text-terminal-green font-bold">AVAILABLE FOR WORK</span>
              </div>
              <p className="text-sm text-gray-400">
                Open to freelance projects, full-time roles, and consulting engagements.
              </p>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'Response Time', value: '< 24 hours' },
                  { label: 'Timezone', value: 'PHT (UTC+8)' },
                  { label: 'Min. Project', value: '$500 USD' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between font-mono text-xs">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="text-gray-300">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact links */}
            <div className="glass-card p-5 space-y-3">
              <div className="font-mono text-xs text-gray-600 mb-2">CHANNELS</div>
              {[
                { icon: '📧', label: 'Email', value: 'carlitom262@gmail.com', href: 'mailto:carlitom262@gmail.com' },
                { icon: '💼', label: 'LinkedIn', value: '/in/carlitom', href: '#' },
                { icon: '🐙', label: 'GitHub', value: '@carlitom', href: '#' },
                { icon: '🐦', label: 'Twitter/X', value: '@carlitom_data', href: '#' },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="flex items-center gap-3 group"
                >
                  <span className="text-lg w-7 text-center">{c.icon}</span>
                  <div>
                    <div className="font-mono text-xs text-gray-500">{c.label}</div>
                    <div className="text-sm text-gray-300 group-hover:text-terminal-cyan transition-colors">
                      {c.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* What I build */}
            <div className="glass-card p-5">
              <div className="font-mono text-xs text-gray-600 mb-3">I BUILD</div>
              <div className="space-y-2">
                {[
                  'ETL & Data Pipelines',
                  'BI Dashboards (Power BI, Tableau)',
                  'Workflow Automation (Zapier, n8n)',
                  'Data Warehouses (BigQuery, Snowflake)',
                  'Python Analytics Scripts',
                  'Custom Reporting Systems',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 font-mono text-xs text-gray-400">
                    <span className="text-terminal-cyan">▸</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
