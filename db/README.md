# QuoteFlow Database

This directory contains the database schema and migration utilities for QuoteFlow, using Bun's built-in SQLite driver (`bun:sqlite`).

## Files

| File | Description |
|------|-------------|
| `schema.sql` | Full database schema with all tables |
| `index.ts` | Database connection and migration utilities |
| `seed.ts` | Seed script for development data |
| `migrations/` | SQL migration files |
| `quoteflow.db` | SQLite database file (created on first run) |

## Tables

- **users** - User accounts with authentication
- **brands** - Per-user branding settings (logo, colors, company info)
- **proposals** - Client proposals with AI-generated content
- **proposal_events** - Analytics tracking events
- **templates** - Saved proposal templates
- **schema_migrations** - Migration tracking

## Commands

```bash
# Run database seed (creates admin user and sample data)
bun run db:seed

# Run migrations (applies schema changes)
bun run db:migrate
```

## Environment Variables

- `DATABASE_PATH` - Path to the SQLite database file (default: `db/quoteflow.db`)

## Development

The database is automatically initialized when the app starts via `db/index.ts`. For development, run `bun run db:seed` to create sample data including an admin user:

- Email: `admin@quoteflow.app`
- Password: `DEV_ONLY_HASH_...` (not a real password hash - use for development only)
