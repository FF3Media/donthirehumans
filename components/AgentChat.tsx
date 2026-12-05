'use client'

import { useEffect, useRef, useState } from 'react'
import { inkOn, onDark } from '@/lib/contrast'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

type Message = { role: 'user' | 'assistant'; content: string }

type Props = {
  slug: string
  name: string
  role: string
  avatar: string
  color: string
}

export default function AgentChat({ slug, name, role, avatar, color }: Props) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [streaming, setStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  // Persistent visitorId — survives reloads, cleared with cookies/localStorage.
  // This is what ties chat memory together across visits for the same browser.
  const visitorIdRef = useRef<string>('')
  const [historyLoaded, setHistoryLoaded] = useState(false)
  // Transcript session tracking — stable per mount
  const sessionIdRef = useRef<string>(
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `session-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  )
  const sessionStartRef = useRef<string>(new Date().toISOString())
  const messagesRef = useRef<Message[]>([])
  const sentRef = useRef<boolean>(false)
  // Update ref whenever messages change so beacon on unload has the latest.
  // Re-arm sentRef when new messages arrive after a prior send so continued
  // conversation also gets emailed at end of session.
  useEffect(() => {
    messagesRef.current = messages
    sentRef.current = false
  }, [messages])

  // Send the transcript to ff@ff3media.com. Called on inactivity and on pagehide/unmount.
  function sendTranscript(useBeacon = false) {
    const msgs = messagesRef.current
    const hasUserMessage = msgs.some((m) => m.role === 'user')
    if (!hasUserMessage) return
    const payload = JSON.stringify({
      slug,
      sessionId: sessionIdRef.current,
      messages: msgs,
      startedAt: sessionStartRef.current,
      referrer: typeof window !== 'undefined' ? window.location.href : '',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
    })
    try {
      if (useBeacon && typeof navigator !== 'undefined' && 'sendBeacon' in navigator) {
        const blob = new Blob([payload], { type: 'application/json' })
        navigator.sendBeacon('/api/chat/transcript', blob)
      } else {
        fetch('/api/chat/transcript', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => {})
      }
      sentRef.current = true
    } catch {
      // Swallow — transcript email is best-effort
    }
  }

  const initialMessage = historyLoaded && messages.length === 0
    ? `Hi, I'm ${name}. Ask me anything about what I do as your ${role}, how I'd work with your business, or what kind of results to expect.`
    : `Hi, I'm ${name}.`

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, streaming])

  // Lock body scroll when open on mobile
  useEffect(() => {
    if (open && window.innerWidth < 720) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Focus input when opening
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250)
  }, [open])

  // Email transcript on page hide / tab close / unmount.
  // Reset sentRef when new user messages come in after a send so later messages also get emailed.
  useEffect(() => {
    function handlePageHide() {
      if (!sentRef.current) sendTranscript(true)
    }
    window.addEventListener('pagehide', handlePageHide)
    window.addEventListener('beforeunload', handlePageHide)
    return () => {
      window.removeEventListener('pagehide', handlePageHide)
      window.removeEventListener('beforeunload', handlePageHide)
      // Component unmount (e.g. route change) — best-effort fetch with keepalive
      if (!sentRef.current) sendTranscript(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Debounced inactivity send: if the user stops typing/chatting for 90s
  // after a message exchange, email the transcript so we never miss it.
  useEffect(() => {
    if (messages.length === 0) return
    const timer = setTimeout(() => {
      if (!sentRef.current) sendTranscript(false)
    }, 90_000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages])

  // Initialize a stable visitorId in localStorage on first mount and
  // hydrate any prior conversation for this (visitor, agent) pair.
  // Memory is best-effort — if the API/DB is unreachable we just start fresh.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const KEY = 'fm_visitor_id'
    let id = ''
    try {
      id = localStorage.getItem(KEY) || ''
      if (!id) {
        id = (typeof crypto !== 'undefined' && 'randomUUID' in crypto)
          ? crypto.randomUUID()
          : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
        localStorage.setItem(KEY, id)
      }
    } catch {
      id = `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
    }
    visitorIdRef.current = id

    fetch(`/api/chat/history?visitorId=${encodeURIComponent(id)}&slug=${encodeURIComponent(slug)}`)
      .then((r) => r.ok ? r.json() : { messages: [] })
      .then((data: { messages: Message[] }) => {
        if (Array.isArray(data.messages) && data.messages.length > 0) {
          setMessages(data.messages)
        }
      })
      .catch(() => {})
      .finally(() => setHistoryLoaded(true))
  }, [slug])

  // Open via #chat hash (so any link with href="#chat" opens the drawer)
  useEffect(() => {
    function checkHash() {
      if (typeof window !== 'undefined' && window.location.hash === '#chat') {
        setOpen(true)
        // Clean the hash so reopening works after closing
        history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  async function send() {
    const text = input.trim()
    if (!text || streaming) return
    setError(null)

    const next: Message[] = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    setStreaming(true)

    // Add placeholder for streaming response
    setMessages([...next, { role: 'assistant', content: '' }])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          messages: next,
          visitorId: visitorIdRef.current || undefined,
        }),
      })

      if (!res.ok || !res.body) {
        throw new Error('Chat unavailable')
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''

      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        acc += chunk
        setMessages([...next, { role: 'assistant', content: acc }])
      }
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Try again or get your free AI plan.')
      setMessages(next) // remove the placeholder
    } finally {
      setStreaming(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  const displayedMessages: Message[] = messages.length === 0
    ? [{ role: 'assistant', content: initialMessage }]
    : messages

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(true)}
            aria-label={`Chat with ${name}`}
            style={{
              position: 'fixed',
              bottom: '24px',
              right: '24px',
              zIndex: 80,
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '8px 20px 8px 8px',
              borderRadius: '980px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: color,
              color: inkOn(color),
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '14px',
              letterSpacing: '-0.01em',
              boxShadow: `0 12px 32px ${color}50, 0 4px 12px rgba(0,0,0,0.2)`,
              transition: 'transform 200ms ease, box-shadow 200ms ease',
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'
            }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              overflow: 'hidden',
              backgroundColor: 'var(--color-dim)',
              flexShrink: 0,
              border: '2px solid rgba(255,255,255,0.4)',
            }}>
              <Image
                src={avatar}
                alt={name}
                width={36}
                height={36}
                style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
              />
            </div>
            <span>Chat with {name}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat drawer */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop on mobile only */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="agent-chat-backdrop"
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                zIndex: 90,
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              role="dialog"
              aria-label={`Chat with ${name}`}
              className="agent-chat-panel"
              style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                zIndex: 100,
                width: 'min(420px, calc(100vw - 48px))',
                height: 'min(640px, calc(100vh - 48px))',
                backgroundColor: '#0F0F10',
                borderRadius: '24px',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {/* Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                backgroundColor: 'var(--color-band)',
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-dim)',
                  flexShrink: 0,
                  border: `2px solid ${color}40`,
                }}>
                  <Image
                    src={avatar}
                    alt={name}
                    width={40}
                    height={40}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '15px',
                    color: '#fff',
                    letterSpacing: '-0.01em',
                  }}>
                    {name}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '12px',
                    color: 'rgba(255,255,255,0.5)',
                    letterSpacing: '-0.01em',
                  }}>
                    <span style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: '#22c55e',
                      animation: 'pulse-dot 2s ease infinite',
                      display: 'inline-block',
                    }} />
                    {role} · Online
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(255,255,255,0.5)',
                    cursor: 'pointer',
                    padding: '6px',
                    fontSize: '20px',
                    lineHeight: 1,
                    transition: 'color 200ms',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
                >
                  ✕
                </button>
              </div>

              {/* Messages */}
              <div
                ref={scrollRef}
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                {displayedMessages.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        maxWidth: '85%',
                        padding: '10px 14px',
                        borderRadius: m.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        backgroundColor: m.role === 'user' ? color : 'rgba(255,255,255,0.06)',
                        color: m.role === 'user' ? inkOn(color) : 'rgba(255,255,255,0.9)',
                        fontFamily: 'var(--font-display)',
                        fontSize: '14px',
                        lineHeight: 1.55,
                        letterSpacing: '-0.01em',
                        whiteSpace: 'pre-wrap',
                        wordWrap: 'break-word',
                      }}
                    >
                      {m.content || (
                        <span style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                          <span className="typing-dot" />
                          <span className="typing-dot" style={{ animationDelay: '150ms' }} />
                          <span className="typing-dot" style={{ animationDelay: '300ms' }} />
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {error && (
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '12px',
                    color: '#ff6b6b',
                    textAlign: 'center',
                    padding: '8px',
                  }}>
                    {error}
                  </div>
                )}
              </div>

              {/* Audit CTA — surfaces for agents that support live audit */}
              {slug === 'paid-search-agent' && (
                <a
                  href={`/contact?agent=${slug}&intent=audit`}
                  onClick={() => { sendTranscript(false) }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    margin: '0 16px 12px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    backgroundColor: `${color}15`,
                    border: `1px solid ${color}40`,
                    textDecoration: 'none',
                    transition: 'background-color 200ms',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = `${color}25` }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = `${color}15` }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '13px',
                      color: '#fff',
                      letterSpacing: '-0.01em',
                    }}>
                      Get my free AI plan
                    </span>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '11px',
                      color: 'rgba(255,255,255,0.55)',
                      letterSpacing: '-0.005em',
                    }}>
                      Includes a review of your Google Ads, GA4 and Meta
                    </span>
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    fontSize: '13px',
                    color: onDark(color),
                    flexShrink: 0,
                    letterSpacing: '-0.01em',
                  }}>
                    Connect →
                  </span>
                </a>
              )}

              {/* Input */}
              <div style={{
                padding: '12px 16px 16px',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                backgroundColor: 'var(--color-band)',
              }}>
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'flex-end',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  borderRadius: '16px',
                  padding: '8px 8px 8px 14px',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`Ask ${name} anything...`}
                    rows={1}
                    style={{
                      flex: 1,
                      background: 'transparent',
                      border: 'none',
                      outline: 'none',
                      resize: 'none',
                      color: '#fff',
                      fontFamily: 'var(--font-display)',
                      fontSize: '14px',
                      lineHeight: 1.5,
                      letterSpacing: '-0.01em',
                      maxHeight: '120px',
                      padding: '6px 0',
                    }}
                  />
                  <button
                    onClick={send}
                    disabled={!input.trim() || streaming}
                    aria-label="Send message"
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: input.trim() && !streaming ? color : 'rgba(255,255,255,0.1)',
                      color: input.trim() && !streaming ? inkOn(color) : '#fff',
                      cursor: input.trim() && !streaming ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: 'background-color 200ms',
                      fontSize: '16px',
                    }}
                  >
                    ↑
                  </button>
                </div>
                <div style={{
                  marginTop: '8px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '10px',
                  color: 'rgba(255,255,255,0.6)',
                  textAlign: 'center',
                  letterSpacing: '0.02em',
                }}>
                  AI employee. May produce errors. Get your free AI plan for specifics.
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes typing-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        .typing-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: rgba(255,255,255,0.6);
          display: inline-block;
          animation: typing-bounce 1.2s ease infinite;
        }
        @media (min-width: 720px) {
          .agent-chat-backdrop { display: none; }
        }
      `}</style>
    </>
  )
}
