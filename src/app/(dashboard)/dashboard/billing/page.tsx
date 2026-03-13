import type { Metadata } from "next";
import { cookies, headers } from "next/headers";

import { auth } from "@/lib/auth";
import { createClient } from "@/utils/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InvoiceHistory } from "@/components/billing/InvoiceHistory";
import { SubscriptionDetails } from "@/components/billing/SubscriptionDetails";
import { getActiveSubscription, getUserInvoices } from "@/lib/stripe-utils";

export const metadata: Metadata = {
  title: "Billing",
  description: "Manage subscriptions, invoices, and billing usage.",
  alternates: { canonical: "/dashboard/billing" },
};


export const dynamic = "force-dynamic";

type BillingPlan = {
  id: string;
  name: string;
  description: string;
  priceCents: number | null;
  interval: string;
  stripePriceId: string | null;
  features: string[];
  highlight?: boolean;
};

const fallbackPlans: BillingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Best for small event teams getting started.",
    priceCents: 4900,
    interval: "month",
    stripePriceId: process.env.STRIPE_PRICE_STARTER ?? null,
    features: [
      "Up to 5 active events",
      "Basic attendee analytics",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Scale your program with premium controls.",
    priceCents: 12900,
    interval: "month",
    stripePriceId: process.env.STRIPE_PRICE_PRO ?? null,
    features: [
      "Unlimited events",
      "Speaker & sponsor management",
      "Priority support",
    ],
    highlight: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Advanced governance for global teams.",
    priceCents: 29900,
    interval: "month",
    stripePriceId: process.env.STRIPE_PRICE_ENTERPRISE ?? null,
    features: [
      "Dedicated success manager",
      "Custom reporting",
      "SLA-backed support",
    ],
  },
];

const formatCurrency = (value?: number | null) => {
  if (value === null || value === undefined) return "--";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value / 100);
};

const normalizePlanKey = (value?: string | null) =>
  value?.toLowerCase().trim() ?? "";

const getSupabaseErrorCode = (error: unknown) => {
  if (!error || typeof error !== "object") return null;
  if ("code" in error && typeof (error as { code?: unknown }).code === "string") {
    return (error as { code: string }).code;
  }
  return null;
};

const isCurrentPlan = (plan: BillingPlan, subscription: any) => {
  if (!subscription) return false;
  const subscriptionPriceId = subscription.price_id || subscription.stripe_price_id;
  if (subscriptionPriceId && plan.stripePriceId) {
    return plan.stripePriceId === subscriptionPriceId;
  }
  const planKey = normalizePlanKey(plan.id) || normalizePlanKey(plan.name);
  const subscriptionKey =
    normalizePlanKey(subscription.plan_name) ||
    normalizePlanKey(subscription.product_id);
  if (!planKey || !subscriptionKey) return false;
  return subscriptionKey.includes(planKey) || planKey.includes(subscriptionKey);
};

export default async function BillingPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  const supabase = await createClient(cookies());

  let plans: BillingPlan[] = fallbackPlans;
  let subscription = null;
  let invoices = [];
  let supabaseNote: string | null = null;

  // Fetch billing plans (if exists in Supabase)
  try {
    const { data, error } = await supabase
      .from("billing_plans")
      .select("*")
      .order("price_cents", { ascending: true });

    if (error) {
      throw error;
    }

    if (data && data.length > 0) {
      plans = data.map((plan) => ({
        id: plan.id ?? plan.slug ?? plan.name?.toLowerCase() ?? "plan",
        name: plan.name ?? "Plan",
        description: plan.description ?? "",
        priceCents: plan.price_cents ?? null,
        interval: plan.interval ?? "month",
        stripePriceId: plan.stripe_price_id ?? null,
        features: Array.isArray(plan.features) ? plan.features : [],
        highlight: plan.highlight ?? false,
      }));
    }
  } catch (error) {
    const code = getSupabaseErrorCode(error);
    if (code !== "PGRST205") {
      console.error("Error fetching billing plans:", error);
    }
    supabaseNote =
      "Supabase billing plans are not configured yet. Showing defaults.";
  }

  // Fetch user's active subscription
  if (user?.id) {
    try {
      const activeSubscription = await getActiveSubscription(user.id);
      subscription = activeSubscription;
    } catch (error) {
      console.error("Error fetching subscription:", error);
    }

    // Fetch user's invoices
    try {
      invoices = await getUserInvoices(user.id);
    } catch (error) {
      console.error("Error fetching invoices:", error);
    }
  }

  const stripeEnabled = Boolean(process.env.STRIPE_SECRET_KEY);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm font-semibold text-[#b00b31]">Billing</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Subscription & invoices
        </h1>
        <p className="text-sm text-gray-600">
          Manage your plan, payment method, and billing history.
        </p>
      </div>

      <div className="grid gap-4">
        {/* Subscription Details */}
        <SubscriptionDetails subscription={subscription} />

        {/* Usage Snapshot */}
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Usage snapshot</CardTitle>
            <CardDescription>Current billing cycle metrics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Active events
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {subscription?.active_events ?? "--"}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Streaming hours
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {subscription?.streaming_hours ?? "--"}
                </p>
              </div>
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Team members
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {subscription?.team_seats ?? "--"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Invoice History */}
        <InvoiceHistory invoices={invoices} />
      </div>

      {/* Plans Section */}
      <section className="space-y-4 mt-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Plans</h2>
          <p className="text-sm text-gray-600">
            Choose the plan that matches your event footprint.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const currentPlan = isCurrentPlan(plan, subscription);
            const highlightCard = currentPlan || plan.highlight;

            return (
              <Card
                key={plan.id}
                className={
                  highlightCard
                    ? "border-[#b00b31] shadow-[0_0_0_1px_rgba(176,11,49,0.2)]"
                    : "border-gray-200"
                }
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{plan.name}</CardTitle>
                    {currentPlan ? (
                      <Badge className="bg-emerald-100 text-emerald-700">
                        Current Plan
                      </Badge>
                    ) : (
                      plan.highlight && (
                        <Badge className="bg-[#b00b31]/10 text-[#b00b31]">
                          Popular
                        </Badge>
                      )
                    )}
                  </div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                  <div>
                    <p className="text-3xl font-semibold text-gray-900">
                      {formatCurrency(plan.priceCents)}
                      <span className="text-sm text-gray-500">
                        /{plan.interval}
                      </span>
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <span className="text-green-600 mr-2">*</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <form action="/api/stripe/checkout" method="POST">
                    <input
                      type="hidden"
                      name="priceId"
                      value={plan.stripePriceId ?? ""}
                    />
                    <input
                      type="hidden"
                      name="customerEmail"
                      value={user?.email ?? ""}
                    />
                    <Button
                      type="submit"
                      className={
                        currentPlan
                          ? "w-full bg-emerald-600 text-white hover:bg-emerald-700"
                          : plan.highlight
                            ? "w-full bg-[#b00b31] text-white hover:bg-[#900a28]"
                            : "w-full"
                      }
                      variant={currentPlan ? "default" : plan.highlight ? "default" : "outline"}
                      disabled={currentPlan || !stripeEnabled || !plan.stripePriceId}
                    >
                      {currentPlan
                        ? "Current Plan"
                        : plan.stripePriceId
                          ? "Upgrade"
                          : "Configure price"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {!stripeEnabled && (
          <p className="text-xs text-amber-600">
            Stripe is not configured. Set STRIPE_SECRET_KEY and price IDs to
            enable billing actions.
          </p>
        )}
        {supabaseNote && (
          <p className="text-xs text-gray-500">{supabaseNote}</p>
        )}
      </section>
    </div>
  );
}



