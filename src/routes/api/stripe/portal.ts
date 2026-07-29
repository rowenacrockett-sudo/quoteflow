/**
 * POST /api/stripe/portal - Create Stripe Customer Portal Session
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader } from "~/lib/auth";
import { createPortalSession } from "~/lib/stripe";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const StripePortalRoute = createRoute({
  method: "post",
  path: "/api/stripe/portal",
  handler: async ({ request }) => {
    try {
      const authHeader = request.headers.get("Authorization");
      const token = extractTokenFromHeader(authHeader);

      if (!token) {
        return json({ error: "Authentication required" }, { status: 401 });
      }

      const payload = await verifyToken(token);
      if (!payload) {
        return json({ error: "Invalid or expired token" }, { status: 401 });
      }

      // Get user with Stripe customer ID
      const user = db
        .query(
          `SELECT stripe_customer_id FROM users WHERE id = ?`
        )
        .get(payload.userId) as { stripe_customer_id: string | null } | undefined;

      if (!user) {
        return json({ error: "User not found" }, { status: 404 });
      }

      if (!user.stripe_customer_id) {
        return json(
          { error: "No Stripe customer found. Please subscribe first." },
          { status: 400 }
        );
      }

      const baseUrl = new URL(request.url).origin;
      const returnUrl = `${baseUrl}/settings`;

      const session = await createPortalSession(
        user.stripe_customer_id,
        returnUrl
      );

      return json({ url: session.url });
    } catch (error) {
      console.error("[Stripe] Portal error:", error);
      return json(
        { error: error instanceof Error ? error.message : "Portal failed" },
        { status: 500 }
      );
    }
  },
});
