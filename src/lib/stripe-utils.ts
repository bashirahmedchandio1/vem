import type Stripe from "stripe";

import { stripe } from "./stripe";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export async function createStripeCustomer(
  userId: string,
  email: string,
  name?: string,
) {
  if (!stripe) {
    throw new Error("Stripe is not configured");
  }

  const supabase = await createClient(cookies());

  try {
    // Check if customer already exists
    const { data: existingCustomer } = await supabase
      .from("customers")
      .select("stripe_customer_id")
      .eq("user_id", userId)
      .single();

    if (existingCustomer?.stripe_customer_id) {
      return existingCustomer.stripe_customer_id;
    }

    // Create new Stripe customer
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        userId,
      },
    });

    // Save customer to database
    await supabase.from("customers").insert({
      id: customer.id,
      user_id: userId,
      stripe_customer_id: customer.id,
      email,
    });

    return customer.id;
  } catch (error: unknown) {
    console.error("Error creating Stripe customer:", error);
    throw error;
  }
}

export async function getOrCreateStripeCustomer(
  userId: string,
  email: string,
  name?: string,
) {
  const supabase = await createClient(cookies());

  // Try to get existing customer
  const { data: existingCustomer } = await supabase
    .from("customers")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .single();

  if (existingCustomer?.stripe_customer_id) {
    return existingCustomer.stripe_customer_id;
  }

  // Create new customer if doesn't exist
  return createStripeCustomer(userId, email, name);
}

export async function createSubscriptionRecord(
  userId: string,
  stripeSubscription: Stripe.Subscription,
) {
  const supabase = await createClient(cookies());

  const subscriptionData = {
    id: `sub_${stripeSubscription.id}`,
    user_id: userId,
    stripe_subscription_id: stripeSubscription.id,
    stripe_customer_id: stripeSubscription.customer,
    price_id: stripeSubscription.items.data[0]?.price.id,
    product_id: stripeSubscription.items.data[0]?.price.product,
    status: stripeSubscription.status,
    plan_name: stripeSubscription.items.data[0]?.price.product,
    amount: stripeSubscription.items.data[0]?.price.unit_amount,
    currency: stripeSubscription.currency,
    interval:
      stripeSubscription.items.data[0]?.price.recurring?.interval || "month",
    current_period_start: new Date(
      stripeSubscription.current_period_start * 1000,
    ),
    current_period_end: new Date(stripeSubscription.current_period_end * 1000),
    auto_renew: !stripeSubscription.cancel_at_period_end,
    cancel_at: stripeSubscription.cancel_at
      ? new Date(stripeSubscription.cancel_at * 1000)
      : null,
  };

  const { error } = await supabase
    .from("subscriptions")
    .upsert([subscriptionData], {
      onConflict: "stripe_subscription_id",
    });

  if (error) {
    console.error("Error creating subscription record:", error);
    throw error;
  }

  return subscriptionData;
}

export async function getActiveSubscription(userId: string) {
  const supabase = await createClient(cookies());

  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .in("status", ["active", "trialing"])
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  if (error && error.code !== "PGRST116") {
    // PGRST116 = no rows found
    console.error("Error fetching subscription:", error);
  }

  return data;
}

export async function getUserInvoices(userId: string) {
  const supabase = await createClient(cookies());

  const { data, error } = await supabase
    .from("invoices")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching invoices:", error);
    return [];
  }

  return data || [];
}

export async function getStripeCustomerId(userId: string) {
  const supabase = await createClient(cookies());

  const { data, error } = await supabase
    .from("customers")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .single();

  if (error || !data) {
    return null;
  }

  return data.stripe_customer_id;
}

export async function updateSubscriptionStatus(
  stripeSubscriptionId: string,
  status: string,
) {
  const supabase = await createClient(cookies());

  const { error } = await supabase
    .from("subscriptions")
    .update({ status, updated_at: new Date() })
    .eq("stripe_subscription_id", stripeSubscriptionId);

  if (error) {
    console.error("Error updating subscription status:", error);
    throw error;
  }
}

export async function addInvoiceRecord(
  userId: string,
  stripeInvoice: Stripe.Invoice,
) {
  const supabase = await createClient(cookies());

  const invoiceData = {
    id: `inv_${stripeInvoice.id}`,
    user_id: userId,
    stripe_invoice_id: stripeInvoice.id,
    stripe_subscription_id: stripeInvoice.subscription,
    amount: stripeInvoice.amount_due,
    currency: stripeInvoice.currency,
    status: stripeInvoice.status,
    paid: stripeInvoice.paid,
    payment_method: stripeInvoice.payment_settings?.payment_method_types?.[0],
    description: stripeInvoice.description,
    invoice_url: stripeInvoice.hosted_invoice_url,
    invoice_pdf_url: stripeInvoice.invoice_pdf,
    due_date: stripeInvoice.due_date
      ? new Date(stripeInvoice.due_date * 1000)
      : null,
  };

  const { error } = await supabase.from("invoices").upsert([invoiceData], {
    onConflict: "stripe_invoice_id",
  });

  if (error) {
    console.error("Error adding invoice record:", error);
  }

  return invoiceData;
}

type Plan = {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: string;
  features: string[];
};

export async function getPlanDetails(tier: string) {
  const plans: Record<string, Plan> = {
    starter: {
      id: "starter",
      name: "Starter",
      description: "Best for small event teams getting started.",
      price: 4900,
      interval: "month",
      features: [
        "Up to 5 active events",
        "Basic attendee analytics",
        "Community support",
      ],
    },
    pro: {
      id: "pro",
      name: "Pro",
      description: "Scale your program with premium controls.",
      price: 12900,
      interval: "month",
      features: [
        "Unlimited events",
        "Speaker & sponsor management",
        "Priority support",
      ],
    },
    enterprise: {
      id: "enterprise",
      name: "Enterprise",
      description: "Advanced governance for global teams.",
      price: 29900,
      interval: "month",
      features: [
        "Dedicated success manager",
        "Custom reporting",
        "SLA-backed support",
      ],
    },
  };

  return plans[tier.toLowerCase()] || null;
}
