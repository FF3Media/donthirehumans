'use client'

import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'

const agents = [
  { label: 'Frank',  avatar: '/Frank.png'  },
  { label: 'Emmy',   avatar: '/Emmy.png'   },
  { label: 'Musa',   avatar: '/Musa.png'   },
  { label: 'Barry',  avatar: '/Barry.png'  },
  { label: 'Clark',  avatar: '/Clark.png'  },
  { label: 'Hannah', avatar: '/Hannah.png' },
  { label: 'Bruce',  avatar: '/Bruce.png'  },
  { label: 'Vera',   avatar: '/Vera.png'   },
  { label: 'Eve',    avatar: '/Evie.png'   },
]

export default function PasswordPage() {
  return (
    <Suspense fallback={<main style={{ minHeight: '100vh', backgroundColor: 'var(--color-surface)' }} />}>
      <PasswordForm />
    </Suspense>
  )
}

function PasswordForm() {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const from = searchParams.get('from') || '/'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(false)

    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: value }),
    })

    if (res.ok) {
      router.push(from)
      router.refresh()
    } else {
      setError(true)
      setLoading(false)
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-surface)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      textAlign: 'center',
    }}>
      <div style={{ width: '100%', maxWidth: '460px' }}>

        {/* Wordmark */}
        <p style={{
          fontFamily: 'var(--font-display, system-ui, -apple-system, sans-serif)',
          fontWeight: 700,
          fontSize: '20px',
          letterSpacing: '-0.02em',
          color: 'var(--color-band)',
          marginBottom: '40px',
        }}>
          Frank Media
        </p>

        {/* Overlapping avatar row — matches homepage hero */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px',
        }}>
          {agents.map((agent, i) => (
            <div
              key={agent.label}
              title={agent.label}
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2.5px solid #FFFFFF',
                backgroundColor: 'var(--color-dim)',
                marginLeft: i === 0 ? 0 : '-14px',
                position: 'relative',
                zIndex: agents.length - i,
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src={agent.avatar}
                alt={agent.label}
                width={52}
                height={52}
                style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
              />
            </div>
          ))}
        </div>

        <p style={{
          fontFamily: 'var(--font-display, system-ui, -apple-system, sans-serif)',
          fontSize: '13px',
          color: 'rgba(10,10,10,0.5)',
          letterSpacing: '-0.01em',
          marginBottom: '40px',
        }}>
          Your AI marketing team is waiting.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            type="password"
            placeholder="Enter password"
            value={value}
            onChange={e => setValue(e.target.value)}
            autoFocus
            style={{
              fontFamily: 'var(--font-display, system-ui, -apple-system, sans-serif)',
              fontSize: '15px',
              color: 'var(--color-band)',
              backgroundColor: 'var(--color-surface)',
              border: error ? '1.5px solid rgba(220,40,40,0.6)' : '1.5px solid rgba(255,255,255,0.11)',
              borderRadius: '12px',
              padding: '14px 16px',
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
              letterSpacing: '0.05em',
              textAlign: 'center',
            }}
          />
          {error && (
            <p style={{
              fontFamily: 'var(--font-display, system-ui, -apple-system, sans-serif)',
              fontSize: '13px',
              color: 'rgba(220,40,40,0.9)',
              letterSpacing: '-0.01em',
              margin: 0,
            }}>
              Incorrect password. Try again.
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !value}
            style={{
              fontFamily: 'var(--font-display, system-ui, -apple-system, sans-serif)',
              fontWeight: 600,
              fontSize: '15px',
              color: '#fff',
              backgroundColor: 'var(--color-accent)',
              border: 'none',
              borderRadius: '980px',
              padding: '14px',
              cursor: loading || !value ? 'not-allowed' : 'pointer',
              opacity: loading || !value ? 0.5 : 1,
              transition: 'opacity 200ms',
            }}
          >
            {loading ? 'Checking…' : 'Enter →'}
          </button>
        </form>

      </div>
    </main>
  )
}
