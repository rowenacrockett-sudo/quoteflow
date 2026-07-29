/**
 * POST /api/auth/register
 * Create a new user account
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { hashPassword, generateToken, getUserByEmail } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const RegisterRoute = createRoute({
  method: "post",
  path: "/api/auth/register",
  handler: async ({ request }) => {
    try {
      const body = await request.json();
      const { email, password, name } = body;

      // Validate input
      if (!email || !password) {
        return json(
          { error: "Email and password are required" },
          { status: 400 }
        );
      }

      if (password.length < 8) {
        return json(
          { error: "Password must be at least 8 characters" },
          { status: 400 }
        );
      }

      // Check if user already exists
      const existingUser = getUserByEmail(db, email);
      if (existingUser) {
        return json(
          { error: "An account with this email already exists" },
          { status: 409 }
        );
      }

      // Hash password and create user
      const passwordHash = await hashPassword(password);
      const user = (
        db.query(
          `INSERT INTO users (id, email, password_hash, name) 
           VALUES (lower(hex(randomblob(16))), ?, ?, ?) 
           RETURNING id, email, name, plan, trial_proposals_used, created_at`
        ).get(email, passwordHash, name || "") as {
          id: string;
          email: string;
          name: string;
          plan: string;
          trial_proposals_used: number;
          created_at: string;
        }
      )!;

      // Create default brand for user
      db.query(
        `INSERT INTO brands (user_id, primary_color, font_family) VALUES (?, '#2563eb', 'Inter')`
      ).run(user.id);

      // Generate JWT token
      const token = await generateToken(user);

      return json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          plan: user.plan,
          trial_proposals_used: user.trial_proposals_used,
          created_at: user.created_at,
        },
      });
    } catch (error) {
      console.error("[Auth] Register error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});
