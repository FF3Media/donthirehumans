'use client'

import { useEffect, useState } from 'react'

type Lead = {
  id: string
  email: string | null
  name: string | null
  business: string | null
  vertical: string | null
  monthly_spend: string | null
  current_roas: string | null
  platforms: string[] | null
  pain_points: string[] | null
  intent: string | null
  status: string
  fit_score: number | null
  agent_slug: string | null
  notes: string | null
  message_count: number
  last_message_at: string | null
  updated_at: string
  created_at: string
}

const STATUS_COLORS: Record<string, string> = {
  new: 'var(--color-muted)',
  qualified: 'var(--color-accent)',
  audit_requested: '#FF9F0A',
  customer: '#0066CC',
  dead: 'var(--color-muted)',
}

export default function LeadsAdminPage() {
  const [leads, setLeads] = useState<Lead[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dbConfigured, setDbConfigured] = useState(true)

  useEffect(() => {
    fetch('/api/admin/leads')
      .then((r) => r.json())
      .then((data) => {
        if (data.error) setError(data.error)
        if (data.dbConfigured === false) setDbConfigured(false)
        setLeads(data.leads || [])
      })
      .catch(() => setError('Failed to load'))
  }, [])

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-band)',
      color: '#fff',
      padding: '40px clamp(20px, 4vw, 48px)',
      fontFamily: 'var(--font-display), -apple-system, sans-serif',
    }}>
      <h1 style={{
        fontSize: 'clamp(24px, 3vw, 32px)',
        fontWeight: 800,
        letterSpacing: '-0.02em',
        marginBottom: '8px',
      }}>
        Lead pipeline
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginBottom: '32px' }}>
        Most recently active first. Profiles are extracted from chat conversations automatically.
      </p>

      {!dbConfigured && (
        <div style={{
          padding: '16px', borderRadius: '12px',
          backgroundColor: 'rgba(255,159,10,0.1)', border: '1px solid rgba(255,159,10,0.3)',
          color: '#FF9F0A', fontSize: '14px', marginBottom: '24px',
        }}>
          Postgres is not configured yet. Set <code>POSTGRES_URL</code> in your Vercel project and run <code>lib/db/schema.sql</code> against it. Until then, chat memory and lead extraction are disabled.
        </div>
      )}

      {error && <div style={{ color: '#FF6B6B', fontSize: '14px' }}>Error: {error}</div>}
      {!leads && !error && dbConfigured && <div style={{ color: 'rgba(255,255,255,0.4)' }}>Loading…</div>}
      {leads && leads.length === 0 && dbConfigured && (
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>No leads yet.</div>
      )}

      <div style={{ display: 'grid', gap: '12px' }}>
        {leads?.map((lead) => {
          const statusColor = STATUS_COLORS[lead.status] || 'var(--color-muted)'
          return (
            <div key={lead.id} style={{
              padding: '20px',
              borderRadius: '14px',
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap',
                marginBottom: '12px',
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <span style={{
                      display: 'inline-block', padding: '3px 10px',
                      borderRadius: '980px', backgroundColor: `${statusColor}25`,
                      border: `1px solid ${statusColor}50`,
                      fontSize: '10px', fontWeight: 700, color: statusColor,
                      letterSpacing: '0.05em', textTransform: 'uppercase',
                    }}>
                      {lead.status}
                    </span>
                    {lead.fit_score && (
                      <span style={{
                        fontSize: '11px',
                        color: lead.fit_score >= 4 ? 'var(--color-accent)' : lead.fit_score >= 3 ? '#FF9F0A' : 'var(--color-muted)',
                      }}>
                        Fit {lead.fit_score}/5
                      </span>
                    )}
                    {lead.agent_slug && (
                      <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
                        · {lead.agent_slug}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 700 }}>
                    {lead.name || lead.business || '(unknown)'}
                    {lead.email && (
                      <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 400, fontSize: '14px', marginLeft: '8px' }}>
                        {lead.email}
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textAlign: 'right' }}>
                  {lead.message_count} msgs<br />
                  {lead.last_message_at && new Date(lead.last_message_at).toLocaleString()}
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: '8px 16px',
                fontSize: '13px',
                color: 'rgba(255,255,255,0.7)',
              }}>
                {lead.vertical && <Field label="Vertical" value={lead.vertical} />}
                {lead.monthly_spend && <Field label="Spend" value={lead.monthly_spend} />}
                {lead.current_roas && <Field label="ROAS" value={lead.current_roas} />}
                {lead.platforms?.length && <Field label="Platforms" value={lead.platforms.join(', ')} />}
                {lead.intent && <Field label="Intent" value={lead.intent} />}
              </div>

              {lead.pain_points && lead.pain_points.length > 0 && (
                <div style={{ marginTop: '10px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
                  <strong style={{ color: 'rgba(255,255,255,0.85)' }}>Pain:</strong> {lead.pain_points.join('; ')}
                </div>
              )}
              {lead.notes && (
                <div style={{ marginTop: '10px', fontSize: '13px', color: 'rgba(255,255,255,0.55)', fontStyle: 'italic' }}>
                  {lead.notes}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </main>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </div>
      <div>{value}</div>
    </div>
  )
}
