// One-shot: run lib/db/schema.sql against the configured Postgres URL.
// Usage: node --env-file=.env.production scripts/run-schema.mjs
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import postgres from 'postgres'

const __dirname = dirname(fileURLToPath(import.meta.url))
const schemaPath = resolve(__dirname, '../lib/db/schema.sql')
const sql = readFileSync(schemaPath, 'utf8')

const url = process.env.POSTGRES_URL || process.env.DATABASE_URL
if (!url) {
  console.error('No POSTGRES_URL / DATABASE_URL in env')
  process.exit(1)
}

const client = postgres(url, { ssl: 'require', max: 1 })
try {
  console.log('Running schema...')
  await client.unsafe(sql)
  const tables = await client`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema='public' ORDER BY table_name
  `
  console.log('OK. Tables:', tables.map(t => t.table_name).join(', '))
} catch (err) {
  console.error('Schema failed:', err.message)
  process.exit(1)
} finally {
  await client.end()
}
