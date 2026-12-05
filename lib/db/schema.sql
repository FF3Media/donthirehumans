-- Frank Media — chat memory schema
-- Run once against the production Postgres URL.
-- Vercel Postgres / Neon: paste into the SQL editor, or run via psql.

CREATE TABLE IF NOT EXISTS lead_profiles (
  id              TEXT PRIMARY KEY,             -- visitorId (UUID generated client-side)
  email           TEXT,                         -- captured once given
  name            TEXT,
  business        TEXT,
  vertical        TEXT,                         -- ecommerce | services | b2b | lead-gen | ...
  monthly_spend   TEXT,                         -- free text, e.g. "$40K/mo"
  current_roas   TEXT,
  platforms       TEXT[],                       -- ['google-ads','meta','tiktok',...]
  pain_points     TEXT[],
  intent          TEXT,                         -- researching | comparing | ready
  status          TEXT DEFAULT 'new',           -- new | qualified | audit_requested | customer | dead
  fit_score       INTEGER,                      -- 1-5
  agent_slug      TEXT,                         -- which agent they're talking to most
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS conversations (
  id              BIGSERIAL PRIMARY KEY,
  visitor_id      TEXT REFERENCES lead_profiles(id) ON DELETE CASCADE,
  agent_slug      TEXT NOT NULL,
  role            TEXT NOT NULL,                -- 'user' | 'assistant'
  content         TEXT NOT NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS conversations_visitor_idx
  ON conversations (visitor_id, agent_slug, created_at);

CREATE INDEX IF NOT EXISTS lead_profiles_email_idx
  ON lead_profiles (email);

CREATE INDEX IF NOT EXISTS lead_profiles_updated_idx
  ON lead_profiles (updated_at DESC);
