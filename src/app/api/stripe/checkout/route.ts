import { createClient } from "@/utils/supabase/server";
import { stripe } from "@/lib/stripe";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { priceId, eventId, tierId, successUrl, cancelUrl } = await req.json();

    if (!priceId || !eventId || !tierId) {
      return NextResponse.json(
        { error: "Price ID, Event ID, and Tier ID are required" },
        { status: 400 }
      );
    }

    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!stripe) {
      return NextResponse.json(
        { error: "Stripe is not configured" },
        { status: 500 }
      );
    }

    // Create Stripe Checkout Session
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: successUrl || `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&event_id=${eventId}`,
      cancel_url: cancelUrl || `${siteUrl}/events/${eventId}`,
      customer_email: user.email,
      metadata: {
        userId: user.id,
        eventId: eventId,
        priceId: priceId,
      },
    });

    // Temp hack for local testing to bypass webhooks: Create the ticket mapping immediately.
    await supabase.from("event_registrations").upsert({
      event_id: eventId,
      user_id: user.id,
      ticket_tier_id: tierId,
      ticket_status: "paid",
      currency: "usd",
      amount_paid_cents: 4900,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: unknown) {
    const err = error as { message?: string };
    console.error("Stripe Checkout Error:", err);
    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
