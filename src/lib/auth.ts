/**
 * QuoteFlow Authentication Module
 * JWT-based authentication using jose library
 */

import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { hash, compare } from "bcryptjs";
import { Database } from "bun:sqlite";
import { join } from "path";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "quoteflow-dev-secret-change-in-production"
);
const JWT_EXPIRATION = "7d";

export interface UserPayload extends JWTPayload {
  userId: string;
  email: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string | null;
  plan: string;
  trial_proposals_used: number;
  created_at: string;
}

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return hash(password, 12);
}

/**
 * Verify a password against a hash
 */
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return compare(password, hash);
}

/**
 * Generate a JWT token for a user
 */
export async function generateToken(user: User): Promise<string> {
  const payload: UserPayload = {
    userId: user.id,
    email: user.email,
  };

  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRATION)
    .sign(JWT_SECRET);
}

/**
 * Verify and decode a JWT token
 */
export async function verifyToken(
  token: string
): Promise<UserPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as UserPayload;
  } catch {
    return null;
  }
}

/**
 * Extract token from Authorization header
 */
export function extractTokenFromHeader(authHeader: string | null): string | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.slice(7);
}

/**
 * Get user from database by ID (without password_hash)
 */
export function getUserById(db: Database, userId: string): User | null {
  const row = db
    .query(
      `SELECT id, email, name, avatar_url, plan, trial_proposals_used, created_at 
       FROM users WHERE id = ?`
    )
    .get(userId) as User | undefined;

  return row || null;
}

/**
 * Get user from database by email (without password_hash)
 */
export function getUserByEmail(db: Database, email: string): User | null {
  const row = db
    .query(
      `SELECT id, email, name, avatar_url, plan, trial_proposals_used, created_at 
       FROM users WHERE email = ?`
    )
    .get(email) as User | undefined;

  return row || null;
}

/**
 * Create a new user
 */
export function createUser(
  db: Database,
  email: string,
  passwordHash: string,
  name: string = ""
): User {
  const id = (
    db.query("SELECT lower(hex(randomblob(16))) as id").get() as { id: string }
  ).id;

  db.query(
    `INSERT INTO users (id, email, password_hash, name) VALUES (?, ?, ?, ?)`
  ).run(id, email, passwordHash, name);

  // Create default brand for user
  db.query(
    `INSERT INTO brands (user_id, primary_color, font_family) VALUES (?, '#2563eb', 'Inter')`
  ).run(id);

  return getUserById(db, id)!;
}

/**
 * Update user password
 */
export function updateUserPassword(
  db: Database,
  userId: string,
  newPasswordHash: string
): void {
  db.query(
    `UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?`
  ).run(newPasswordHash, userId);
}
