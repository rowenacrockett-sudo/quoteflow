/**
 * QuoteFlow Database Module
 * Uses Bun's built-in SQLite driver (bun:sqlite)
 */

import { Database } from "bun:sqlite";
import { readFileSync } from "fs";
import { join } from "path";

const DB_PATH = process.env.DATABASE_PATH || join(import.meta.dir, "quoteflow.db");

// Create database connection
export const db = new Database(DB_PATH, { create: true });

// Enable WAL mode for better concurrent performance
db.exec("PRAGMA journal_mode = WAL;");

// Initialize schema
export function initializeDatabase() {
  const schemaPath = join(import.meta.dir, "schema.sql");
  const schema = readFileSync(schemaPath, "utf-8");
  db.exec(schema);
  console.log("[DB] Database schema initialized");
}

// Run migrations
export function runMigrations() {
  // Get current version
  const versionRow = db.query(
    "SELECT COALESCE(MAX(version), 0) as version FROM schema_migrations"
  ).get() as { version: number };

  const currentVersion = versionRow.version;
  const migrationsDir = join(import.meta.dir, "migrations");

  // Read migration files
  const migrationFiles = [
    { version: 1, name: "001_initial_schema.sql" },
  ];

  for (const migration of migrationFiles) {
    if (migration.version > currentVersion) {
      const migrationPath = join(migrationsDir, migration.name);
      try {
        const sql = readFileSync(migrationPath, "utf-8");
        db.exec(sql);
        db.query(
          "INSERT INTO schema_migrations (version) VALUES (?)"
        ).run(migration.version);
        console.log(`[DB] Applied migration ${migration.version}`);
      } catch (error) {
        console.error(`[DB] Failed to apply migration ${migration.version}:`, error);
        throw error;
      }
    }
  }
}

// Helper to generate UUID v4
export function generateId(): string {
  const result = db.query("SELECT lower(hex(randomblob(16))) as id").get() as { id: string };
  return result.id;
}

// Helper to get current timestamp
export function now(): string {
  const result = db.query("SELECT datetime('now') as ts").get() as { ts: string };
  return result.ts;
}

// Initialize on module load
initializeDatabase();
