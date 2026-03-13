import { NextResponse } from "next/server";

import { stripe } from "@/lib/stripe";

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured." },
      { status: 500 },
    );
  }

  const formData = await request.formData();
  const priceId = formData.get("priceId")?.toString();
  const customerEmail = formData.get("customerEmail")?.toString();

  if (!priceId) {
    return NextResponse.json({ error: "Missing priceId." }, { status: 400 });
  }

  const origin =
    request.headers.get("origin") ||
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${origin}/dashboard/billing?checkout=success`,
    cancel_url: `${origin}/dashboard/billing?checkout=cancel`,
    customer_email: customerEmail || undefined,
  });

  if (!session.url) {
    return NextResponse.json(
      { error: "Unable to create Stripe checkout session." },
      { status: 500 },
    );
  }

  return NextResponse.redirect(session.url, { status: 303 });
}
