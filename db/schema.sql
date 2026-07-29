-- QuoteFlow Database Schema
-- Based on PRD Section 6

-- Enable foreign keys
PRAGMA foreign_keys = ON;

-- Users
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  password_hash TEXT NOT NULL,
  plan TEXT NOT NULL DEFAULT 'free', -- 'free', 'professional', 'agency'
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  trial_proposals_used INTEGER DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Brand settings
CREATE TABLE IF NOT EXISTS brands (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  logo_url TEXT,
  primary_color TEXT DEFAULT '#2563eb',
  font_family TEXT DEFAULT 'Inter',
  company_name TEXT,
  company_website TEXT,
  company_email TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Proposals
CREATE TABLE IF NOT EXISTS proposals (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft', -- draft, sent, viewed, signed, won, lost
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_company TEXT,

  -- User input (raw)
  scope_notes TEXT,
  deliverables TEXT,       -- JSON array of strings
  pricing_items TEXT,      -- JSON array of {description, amount}
  timeline TEXT,
  additional_notes TEXT,

  -- AI generated content (JSON)
  generated_content TEXT,  -- Full structured content from LLM
  ai_model TEXT,           -- Which model generated it

  -- Tracking
  sent_at TEXT,
  viewed_at TEXT,
  signed_at TEXT,
  signature_data TEXT,     -- JSON {name, email, ip, timestamp, signature_image}

  -- Metadata
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Proposal events (analytics)
CREATE TABLE IF NOT EXISTS proposal_events (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  proposal_id TEXT NOT NULL REFERENCES proposals(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL, -- 'opened', 'section_viewed', 'email_opened', 'signed'
  metadata TEXT,           -- JSON with extra data
  ip_address TEXT,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Templates
CREATE TABLE IF NOT EXISTS templates (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  template_content TEXT NOT NULL, -- JSON structure
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_proposals_user_id ON proposals(user_id);
CREATE INDEX IF NOT EXISTS idx_proposals_status ON proposals(status);
CREATE INDEX IF NOT EXISTS idx_proposal_events_proposal_id ON proposal_events(proposal_id);
CREATE INDEX IF NOT EXISTS idx_templates_user_id ON templates(user_id);

-- Migrations tracking table
CREATE TABLE IF NOT EXISTS schema_migrations (
  version INTEGER PRIMARY KEY,
  applied_at TEXT NOT NULL DEFAULT (datetime('now'))
);
