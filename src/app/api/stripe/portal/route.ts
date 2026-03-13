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
  const customerId = formData.get("customerId")?.toString();

  if (!customerId) {
    return NextResponse.json(
      { error: "Missing customerId." },
      { status: 400 },
    );
  }

  const origin =
    request.headers.get("origin") ||
    process.env.BETTER_AUTH_URL ||
    "http://localhost:3000";

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${origin}/dashboard/billing`,
  });

  return NextResponse.redirect(session.url, { status: 303 });
}
