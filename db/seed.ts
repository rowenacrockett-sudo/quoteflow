/**
 * QuoteFlow Database Seed Script
 * Run with: bun run db/seed.ts
 */

import { Database } from "bun:sqlite";
import { readFileSync } from "fs";
import { join } from "path";

const DB_PATH = process.env.DATABASE_PATH || join(import.meta.dir, "quoteflow.db");

const db = new Database(DB_PATH, { create: true });
db.exec("PRAGMA foreign_keys = ON;");

// Run schema
const schemaPath = join(import.meta.dir, "schema.sql");
const schema = readFileSync(schemaPath, "utf-8");
db.exec(schema);
console.log("[DB] Schema applied");

// Create a test admin user (for development only)
const adminEmail = "admin@quoteflow.app";
const existingAdmin = db.query("SELECT id FROM users WHERE email = ?").get(adminEmail);

if (!existingAdmin) {
  // Insert admin user with password "admin123" (bcrypt hash would be used in production)
  // For dev purposes, we store a simple hash - in production use proper bcrypt
  const passwordHash = "DEV_ONLY_HASH_" + Math.random().toString(36).substring(2);
  
  db.query(`
    INSERT INTO users (email, name, password_hash, plan)
    VALUES (?, ?, ?, ?)
  `).run(adminEmail, "Admin User", passwordHash, "agency");
  
  console.log("[DB] Admin user created:", adminEmail);
  
  // Create default brand for admin
  const adminUser = db.query("SELECT id FROM users WHERE email = ?").get(adminEmail) as { id: string };
  db.query(`
    INSERT INTO brands (user_id, company_name, company_email, primary_color)
    VALUES (?, ?, ?, ?)
  `).run(adminUser.id, "QuoteFlow Demo", adminEmail, "#2563eb");
  
  console.log("[DB] Admin brand created");
} else {
  console.log("[DB] Admin user already exists");
}

// Create sample template
const sampleTemplateCheck = db.query("SELECT id FROM templates WHERE name = ?").get("Standard Service Proposal");
if (!sampleTemplateCheck) {
  const adminUser = db.query("SELECT id FROM users WHERE email = ?").get(adminEmail) as { id: string };
  const templateContent = JSON.stringify({
    header: { projectTitle: "{{title}}", clientName: "{{client_name}}", proposalDate: "{{date}}" },
    executiveSummary: "This proposal outlines the scope of work, deliverables, and investment for the project.",
    scopeOfWork: "{{scope}}",
    deliverables: ["{{deliverable_1}}", "{{deliverable_2}}"],
    pricing: [],
    total: 0,
    timeline: "{{timeline}}",
    termsAndConditions: "Payment terms: 50% upfront, 50% upon completion.",
    nextSteps: "1. Review this proposal\n2. Sign below to accept\n3. We'll begin work immediately"
  });
  
  db.query(`
    INSERT INTO templates (user_id, name, description, template_content)
    VALUES (?, ?, ?, ?)
  `).run(adminUser.id, "Standard Service Proposal", "A basic template for service-based projects", templateContent);
  
  console.log("[DB] Sample template created");
}

console.log("[DB] Seed complete!");
db.close();
