import { NextRequest, NextResponse } from "next/server";
import { type SupabaseClient } from "@supabase/supabase-js";
import type Stripe from "stripe";

import { stripe } from "@/lib/stripe";
import {
  updateSubscriptionStatus,
  addInvoiceRecord,
  createSubscriptionRecord,
} from "@/lib/stripe-utils";
import { createAdminClient } from "@/utils/supabase/admin";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

async function getUserIdFromStripeCustomer(
  customerId: string,
  supabase: SupabaseClient,
): Promise<string | null> {
  const { data, error } = await supabase
    .from("customers")
    .select("user_id")
    .eq("stripe_customer_id", customerId)
    .single();

  if (error || !data) {
    return null;
  }

  return data.user_id;
}

async function handleSubscriptionCreated(
  event: Stripe.Event,
  supabase: SupabaseClient,
) {
  const subscription = event.data.object as Stripe.Subscription;
  const userId = await getUserIdFromStripeCustomer(
    subscription.customer as string,
    supabase,
  );

  if (!userId) {
    console.error(
      "Could not find user for Stripe subscription:",
      subscription.id,
    );
    return;
  }

  await createSubscriptionRecord(userId, subscription);
  console.log("Subscription created:", subscription.id);
}

async function handleSubscriptionUpdated(
  event: Stripe.Event,
  supabase: SupabaseClient,
) {
  const subscription = event.data.object as Stripe.Subscription;
  const userId = await getUserIdFromStripeCustomer(
    subscription.customer as string,
    supabase,
  );

  if (!userId) {
    console.error(
      "Could not find user for Stripe subscription:",
      subscription.id,
    );
    return;
  }

  await createSubscriptionRecord(userId, subscription);
  console.log("Subscription updated:", subscription.id);
}

async function handleSubscriptionDeleted(event: Stripe.Event) {
  const subscription = event.data.object as Stripe.Subscription;

  await updateSubscriptionStatus(subscription.id, "cancelled");
  console.log("Subscription deleted:", subscription.id);
}

async function handleInvoiceCreated(
  event: Stripe.Event,
  supabase: SupabaseClient,
) {
  const invoice = event.data.object as Stripe.Invoice;

  // Skip draft invoices
  if (invoice.status === "draft") {
    return;
  }

  const userId = await getUserIdFromStripeCustomer(
    invoice.customer as string,
    supabase,
  );

  if (!userId) {
    console.error("Could not find user for Stripe invoice:", invoice.id);
    return;
  }

  await addInvoiceRecord(userId, invoice);
  console.log("Invoice created:", invoice.id);
}

async function handleInvoiceAttemptingPayment(event: Stripe.Event) {
  const invoice = event.data.object as Stripe.Invoice;
  console.log("Invoice payment attempt:", invoice.id);
}

async function handleInvoicePaymentSucceeded(
  event: Stripe.Event,
  supabase: SupabaseClient,
) {
  const invoice = event.data.object as Stripe.Invoice;
  const userId = await getUserIdFromStripeCustomer(
    invoice.customer as string,
    supabase,
  );

  if (userId) {
    await addInvoiceRecord(userId, invoice);
    console.log("Invoice payment succeeded:", invoice.id);
  }
}

async function handleInvoicePaymentFailed(
  event: Stripe.Event,
  supabase: SupabaseClient,
) {
  const invoice = event.data.object as Stripe.Invoice;
  const userId = await getUserIdFromStripeCustomer(
    invoice.customer as string,
    supabase,
  );

  if (userId) {
    await addInvoiceRecord(userId, invoice);
    console.log("Invoice payment failed:", invoice.id);
    // TODO: Send email notification to user about payment failure
  }
}

async function handleChargeSucceeded(event: Stripe.Event) {
  const charge = event.data.object as Stripe.Charge;
  console.log("Charge succeeded:", charge.id);
}

async function handleChargeFailed(event: Stripe.Event) {
  const charge = event.data.object as Stripe.Charge;
  console.log("Charge failed:", charge.id);
  // TODO: Send email notification to user about payment failure
}

async function handleChargeDisputeCreated(event: Stripe.Event) {
  const dispute = event.data.object as Stripe.Dispute;
  console.warn("Dispute created:", dispute.id);
  // TODO: Alert admin about dispute
}

export async function POST(request: NextRequest) {
  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      { error: "Stripe webhook not configured" },
      { status: 400 },
    );
  }

  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Create Supabase client inside the async POST handler
  let adminSupabase: ReturnType<typeof createAdminClient> | null = null;
  try {
    adminSupabase = createAdminClient();
  } catch (error) {
    console.error("Supabase service role key missing:", error);
  }

  try {
    if (!adminSupabase) {
      throw new Error("SUPABASE_SERVICE_ROLE_KEY is required for Stripe webhooks");
    }

    switch (event.type) {
      // Subscription events
      case "customer.subscription.created":
        await handleSubscriptionCreated(event, adminSupabase);
        break;
      case "customer.subscription.updated":
        await handleSubscriptionUpdated(event, adminSupabase);
        break;
      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event);
        break;

      // Invoice events
      case "invoice.created":
        await handleInvoiceCreated(event, adminSupabase);
        break;
      case "invoice.payment_action_required":
        await handleInvoiceAttemptingPayment(event);
        break;
      case "invoice.payment_succeeded":
        await handleInvoicePaymentSucceeded(event, adminSupabase);
        break;
      case "invoice.payment_failed":
        await handleInvoicePaymentFailed(event, adminSupabase);
        break;

      // Charge events
      case "charge.succeeded":
        await handleChargeSucceeded(event);
        break;
      case "charge.failed":
        await handleChargeFailed(event);
        break;

      // Dispute events
      case "charge.dispute.created":
        await handleChargeDisputeCreated(event);
        break;

      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const eventId = session.metadata?.eventId;
        const ticketTierId = session.metadata?.ticketTierId;

        if (!adminSupabase) {
          throw new Error("SUPABASE_SERVICE_ROLE_KEY is required for ticket webhooks");
        }

        if (userId && eventId && ticketTierId) {
          const { data: attendee } = await adminSupabase
            .from("attendees")
            .select("id")
            .eq("user_id", userId)
            .maybeSingle();

          await adminSupabase.from("event_registrations").upsert({
            event_id: eventId,
            user_id: userId,
            attendee_id: attendee?.id ?? null,
            ticket_tier_id: ticketTierId,
            ticket_status: "paid",
            stripe_checkout_session_id: session.id,
            stripe_payment_intent_id: session.payment_intent,
            amount_paid_cents: session.amount_total ?? null,
            currency: session.currency ?? "usd",
          });
        }
        break;
      }
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    console.error("Webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
