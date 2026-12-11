-- Speech to Text — initial schema (D1)
-- Tables per the backend contract (owner-accounts.md / backend-contract.md):
-- google_sessions, waffo_orders, shipsite_contact_messages, usage_counts,
-- transcription_jobs, credit_ledger (one-time pass minutes).

CREATE TABLE IF NOT EXISTS google_sessions (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  plan TEXT NOT NULL DEFAULT 'free',
  minutes INTEGER NOT NULL DEFAULT 0,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_google_sessions_email ON google_sessions(email);

CREATE TABLE IF NOT EXISTS waffo_orders (
  payment_request_id TEXT PRIMARY KEY,
  tier TEXT NOT NULL,
  order_status TEXT NOT NULL,
  plan TEXT NOT NULL DEFAULT 'free',
  metadata TEXT,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS shipsite_contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  dedup_key TEXT,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_shipsite_contact_messages_dedup ON shipsite_contact_messages(dedup_key);

CREATE TABLE IF NOT EXISTS usage_counts (
  email TEXT PRIMARY KEY,
  used_minutes INTEGER NOT NULL DEFAULT 0,
  last_reset INTEGER,
  daily_count INTEGER NOT NULL DEFAULT 0,
  daily_reset INTEGER
);

CREATE TABLE IF NOT EXISTS transcription_jobs (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size INTEGER NOT NULL,
  language TEXT NOT NULL DEFAULT 'auto',
  retain_seconds INTEGER NOT NULL DEFAULT 604800,
  speed TEXT NOT NULL DEFAULT 'standard',
  duration_seconds REAL,
  status TEXT NOT NULL DEFAULT 'queued',
  transcript TEXT,
  error TEXT,
  created_at INTEGER NOT NULL,
  expires_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_transcription_jobs_email ON transcription_jobs(email);
CREATE INDEX IF NOT EXISTS idx_transcription_jobs_status ON transcription_jobs(status);

CREATE TABLE IF NOT EXISTS credit_ledger (
  email TEXT PRIMARY KEY,
  minutes INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL
);
