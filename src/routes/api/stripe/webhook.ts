/**
 * POST /api/stripe/webhook - Handle Stripe Webhooks
 */
import { createRoute, json } from "@tanstack/react-start";
import { Database } from "bun:sqlite";
import { join } from "path";
import { constructWebhookEvent } from "~/lib/stripe";

const db = new Database(join(import.meta.dir, "db/quoteflow.db"));
const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || "";

export const StripeWebhookRoute = createRoute({
  method: "post",
  path: "/api/stripe/webhook",
  handler: async ({ request }) => {
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return json({ error: "Missing stripe-signature header" }, { status: 400 });
    }

    if (!WEBHOOK_SECRET) {
      console.error("[Stripe] WEBHOOK_SECRET not configured");
      return json({ error: "Webhook not configured" }, { status: 500 });
    }

    let event;
    try {
      const payload = await request.text();
      event = constructWebhookEvent(payload, signature, WEBHOOK_SECRET);
    } catch (error) {
      console.error("[Stripe] Webhook signature verification failed:", error);
      return json({ error: "Invalid signature" }, { status: 400 });
    }

    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as {
            client_reference_id: string;
            customer_email: string;
            metadata: { plan: string };
            subscription: string;
          };

          const userId = session.client_reference_id;
          const plan = session.metadata?.plan || "professional";

          // Get customer ID from Stripe (we'd need to create customer first in real impl)
          // For now, store the subscription info
          db.query(
            `UPDATE users SET 
              plan = ?, 
              stripe_subscription_id = ?,
              updated_at = datetime('now')
            WHERE id = ?`
          ).run(plan, session.subscription, userId);

          console.log(`[Stripe] Subscription created for user ${userId}, plan: ${plan}`);
          break;
        }

        case "customer.subscription.updated": {
          const subscription = event.data.object as {
            id: string;
            status: string;
            metadata: { userId?: string };
          };

          // Find user by subscription ID
          const user = db
            .query(
              `SELECT id FROM users WHERE stripe_subscription_id = ?`
            )
            .get(subscription.id) as { id: string } | undefined;

          if (user) {
            let plan = "free";
            if (subscription.status === "active") {
              plan = "professional"; // Default, could check price ID from subscription
            }
            db.query(
              `UPDATE users SET plan = ?, updated_at = datetime('now') WHERE id = ?`
            ).run(plan, user.id);
          }
          break;
        }

        case "customer.subscription.deleted": {
          const subscription = event.data.object as {
            id: string;
          };

          // Downgrade user to free plan
          db.query(
            `UPDATE users SET 
              plan = 'free', 
              stripe_subscription_id = NULL,
              updated_at = datetime('now')
            WHERE stripe_subscription_id = ?`
          ).run(subscription.id);

          console.log(`[Stripe] Subscription cancelled for subscription ${subscription.id}`);
          break;
        }

        case "invoice.payment_failed": {
          const invoice = event.data.object as {
            customer: string;
          };

          // Could send reminder email here
          console.log(`[Stripe] Payment failed for customer ${invoice.customer}`);
          break;
        }

        default:
          console.log(`[Stripe] Unhandled event type: ${event.type}`);
      }

      return json({ received: true });
    } catch (error) {
      console.error("[Stripe] Webhook handler error:", error);
      return json({ error: "Webhook handler failed" }, { status: 500 });
    }
  },
});
