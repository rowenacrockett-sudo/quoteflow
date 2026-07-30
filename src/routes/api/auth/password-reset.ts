/**
 * POST /api/auth/password-reset
 * Request a password reset email
 * 
 * For MVP: This just validates the email exists and returns success.
 * Future: Send actual reset email with token link.
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { getUserByEmail } from "~/lib/auth";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const PasswordResetRoute = createRoute({
  method: "post",
  path: "/api/auth/password-reset",
  handler: async ({ request }) => {
    try {
      const body = await request.json();
      const { email } = body;

      if (!email) {
        return json({ error: "Email is required" }, { status: 400 });
      }

      // Check if user exists
      const user = getUserByEmail(db, email);

      // Always return success to prevent email enumeration attacks
      if (!user) {
        return json({
          success: true,
          message: "If an account with that email exists, a password reset link has been sent.",
        });
      }

      // TODO: Generate reset token, store it, and send email
      // For now, we just acknowledge the request
      console.log(`[Auth] Password reset requested for: ${email}`);

      return json({
        success: true,
        message: "If an account with that email exists, a password reset link has been sent.",
      });
    } catch (error) {
      console.error("[Auth] Password reset error:", error);
      // Still return success to prevent email enumeration
      return json({
        success: true,
        message: "If an account with that email exists, a password reset link has been sent.",
      });
    }
  },
});
