/**
 * POST /api/auth/login
 * Authenticate user and return JWT token
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyPassword, generateToken } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const LoginRoute = createRoute({
  method: "post",
  path: "/api/auth/login",
  handler: async ({ request }) => {
    try {
      const body = await request.json();
      const { email, password } = body;

      // Validate input
      if (!email || !password) {
        return json(
          { error: "Email and password are required" },
          { status: 400 }
        );
      }

      // Find user
      const user = db
        .query(
          `SELECT id, email, name, avatar_url, plan, trial_proposals_used, created_at, password_hash
           FROM users WHERE email = ?`
        )
        .get(email) as {
          id: string;
          email: string;
          name: string;
          avatar_url: string | null;
          plan: string;
          trial_proposals_used: number;
          created_at: string;
          password_hash: string;
        } | undefined;

      if (!user) {
        return json({ error: "Invalid email or password" }, { status: 401 });
      }

      // Verify password
      const isValid = await verifyPassword(password, user.password_hash);
      if (!isValid) {
        return json({ error: "Invalid email or password" }, { status: 401 });
      }

      // Generate JWT token
      const token = await generateToken({
        id: user.id,
        email: user.email,
        name: user.name,
        avatar_url: user.avatar_url,
        plan: user.plan,
        trial_proposals_used: user.trial_proposals_used,
        created_at: user.created_at,
      });

      return json({
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          avatar_url: user.avatar_url,
          plan: user.plan,
          trial_proposals_used: user.trial_proposals_used,
          created_at: user.created_at,
        },
      });
    } catch (error) {
      console.error("[Auth] Login error:", error);
      return json({ error: "Internal server error" }, { status: 500 });
    }
  },
});
