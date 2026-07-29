/**
 * QuoteFlow Stripe Integration Module
 * Handles subscription checkout, webhooks, and customer portal
 */

import Stripe from "stripe";

const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY;

export const PLANS = {
  professional: {
    name: "Professional",
    priceId: process.env.STRIPE_PROFESSIONAL_PRICE_ID || "price_professional",
    price: 2900, // $29.00 in cents
    interval: "month" as const,
    features: ["Unlimited proposals", "Custom branding", "Email follow-ups"],
  },
  agency: {
    name: "Agency",
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || "price_agency",
    price: 7900, // $79.00 in cents
    interval: "month" as const,
    features: [
      "Everything in Professional",
      "Multiple users",
      "CRM integrations",
      "Advanced analytics",
    ],
  },
} as const;

export type PlanType = keyof typeof PLANS;

let stripeClient: Stripe | null = null;

export function getStripe(): Stripe {
  if (!STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY environment variable is not set");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(STRIPE_SECRET_KEY, {
      apiVersion: "2024-12-18.acacia",
    });
  }

  return stripeClient;
}

/**
 * Create a Stripe Checkout Session for subscription
 */
export async function createCheckoutSession(
  userId: string,
  email: string,
  plan: PlanType,
  successUrl: string,
  cancelUrl: string
): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe();
  const planData = PLANS[plan];

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: email,
    client_reference_id: userId,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: `QuoteFlow ${planData.name}`,
            description: planData.features.join(", "),
          },
          unit_amount: planData.price,
          recurring: {
            interval: planData.interval,
          },
        },
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: {
      userId,
      plan,
    },
  });

  return session;
}

/**
 * Create a Stripe Customer Portal Session
 */
export async function createPortalSession(
  customerId: string,
  returnUrl: string
): Promise<Stripe.BillingPortal.Session> {
  const stripe = getStripe();

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });

  return session;
}

/**
 * Handle Stripe webhook events
 */
export function constructWebhookEvent(
  payload: string,
  signature: string,
  webhookSecret: string
): Stripe.Event {
  const stripe = getStripe();
  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}
