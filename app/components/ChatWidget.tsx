'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SUGGESTED = [
  "What are Carl's skills?",
  'Tell me about projects',
  'Is he available to hire?',
  'What tools does he use?',
]

function TypingIndicator() {
  return (
    <div className="chat-bot px-4 py-3 flex items-center gap-1.5 w-20">
      {[0, 0.2, 0.4].map((delay, i) => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-terminal-green/70 animate-bounce"
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  )
}

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-6 h-6 rounded-full bg-terminal-green/20 border border-terminal-green/30 flex items-center justify-center text-xs mr-2 mt-1 flex-shrink-0">
          A
        </div>
      )}
      <div
        className={`max-w-[85%] px-3 py-2.5 text-xs leading-relaxed ${isUser ? 'chat-user text-gray-100' : 'chat-bot text-gray-200'}`}
        style={{ whiteSpace: 'pre-line' }}
        dangerouslySetInnerHTML={{
          __html: msg.content
            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
            .replace(/▸/g, '<span class="text-terminal-cyan">▸</span>')
            .replace(/📊|🤖|📈|👥|📧|💼|🐙|🐦|✅|⚡|🎨|🧠|💬|👋/g, (m) => `<span>${m}</span>`),
        }}
      />
    </motion.div>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Carl's portfolio assistant 👋\n\nAsk me about Carl's skills, projects, experience, or how to hire him.",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSuggested, setShowSuggested] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [open])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text: string) => {
    const userMsg = text || input.trim()
    if (!userMsg || loading) return

    setInput('')
    setShowSuggested(false)
    setMessages((p) => [...p, { role: 'user', content: userMsg, timestamp: new Date() }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(-6).map((m) => ({ role: m.role, content: m.content })),
        }),
      })
      const data = await res.json()
      setMessages((p) => [...p, { role: 'assistant', content: data.reply || 'Sorry, something went wrong.', timestamp: new Date() }])
    } catch {
      setMessages((p) => [...p, { role: 'assistant', content: 'Connection error. Please try again.', timestamp: new Date() }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((p) => !p)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl"
        style={{
          background: open
            ? 'rgba(13,21,38,0.95)'
            : 'linear-gradient(135deg, rgba(0,212,255,0.9), rgba(0,255,135,0.7))',
          border: '1px solid rgba(0,212,255,0.4)',
          boxShadow: '0 0 30px rgba(0,212,255,0.3)',
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} className="text-gray-300 text-lg">✕</motion.span>
          ) : (
            <motion.span key="open" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="text-dark-950 text-2xl">💬</motion.span>
          )}
        </AnimatePresence>
        {/* Unread dot */}
        {!open && (
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-terminal-green border-2 border-dark-950 animate-pulse" />
        )}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 flex flex-col rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: 'rgba(10,15,30,0.97)',
              border: '1px solid rgba(0,212,255,0.2)',
              boxShadow: '0 0 60px rgba(0,212,255,0.1)',
              maxHeight: '520px',
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-3 flex items-center gap-3 border-b"
              style={{ borderColor: 'rgba(0,212,255,0.12)', background: 'rgba(0,212,255,0.05)' }}
            >
              <div className="w-8 h-8 rounded-xl bg-terminal-green/20 border border-terminal-green/40 flex items-center justify-center text-sm font-bold text-terminal-green font-mono">
                A
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-white">Carl's Assistant</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
                  <span className="font-mono text-[10px] text-terminal-green">online</span>
                </div>
              </div>
              <div className="ml-auto font-mono text-[10px] text-gray-600 border border-gray-800 px-2 py-0.5 rounded">
                AI
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0" style={{ maxHeight: '340px' }}>
              {messages.map((msg, i) => (
                <MessageBubble key={i} msg={msg} />
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="w-6 h-6 rounded-full bg-terminal-green/20 border border-terminal-green/30 flex items-center justify-center text-xs mr-2 mt-1">A</div>
                  <TypingIndicator />
                </div>
              )}

              {/* Suggested questions */}
              {showSuggested && messages.length === 1 && (
                <div className="space-y-1.5 mt-2">
                  <div className="font-mono text-[10px] text-gray-600">Suggested:</div>
                  {SUGGESTED.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="block w-full text-left font-mono text-[11px] px-3 py-2 rounded-lg border border-white/8 text-gray-400 hover:border-terminal-cyan/30 hover:text-terminal-cyan transition-all"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t" style={{ borderColor: 'rgba(0,212,255,0.1)' }}>
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send(input)}
                  placeholder="Ask about skills, projects..."
                  disabled={loading}
                  className="flex-1 bg-dark-800/80 border border-white/10 rounded-xl px-3 py-2 font-mono text-xs text-gray-200 placeholder-gray-700 focus:outline-none focus:border-terminal-cyan/40 disabled:opacity-50 transition-colors"
                />
                <button
                  onClick={() => send(input)}
                  disabled={loading || !input.trim()}
                  className="w-9 h-9 rounded-xl bg-terminal-cyan/20 border border-terminal-cyan/30 flex items-center justify-center text-terminal-cyan hover:bg-terminal-cyan/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0"
                >
                  ▶
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
