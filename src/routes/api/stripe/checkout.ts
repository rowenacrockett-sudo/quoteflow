/**
 * POST /api/stripe/checkout - Create Stripe Checkout Session
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { verifyToken, extractTokenFromHeader } from "~/lib/auth";
import { createCheckoutSession, PLANS, type PlanType } from "~/lib/stripe";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));

export const StripeCheckoutRoute = createRoute({
  method: "post",
  path: "/api/stripe/checkout",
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

      const body = await request.json();
      const { plan } = body as { plan: PlanType };

      if (!plan || !PLANS[plan]) {
        return json(
          { error: "Invalid plan. Must be 'professional' or 'agency'" },
          { status: 400 }
        );
      }

      // Get user email
      const user = db
        .query(`SELECT email FROM users WHERE id = ?`)
        .get(payload.userId) as { email: string } | undefined;

      if (!user) {
        return json({ error: "User not found" }, { status: 404 });
      }

      const baseUrl = new URL(request.url).origin;
      const successUrl = `${baseUrl}/dashboard?upgrade=success`;
      const cancelUrl = `${baseUrl}/settings?upgrade=cancelled`;

      const session = await createCheckoutSession(
        payload.userId,
        user.email,
        plan,
        successUrl,
        cancelUrl
      );

      return json({ url: session.url });
    } catch (error) {
      console.error("[Stripe] Checkout error:", error);
      return json(
        { error: error instanceof Error ? error.message : "Checkout failed" },
        { status: 500 }
      );
    }
  },
});
