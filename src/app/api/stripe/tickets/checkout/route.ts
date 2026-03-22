import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { stripe } from "@/lib/stripe";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
      { status: 400 },
    );
  }

  const formData = await request.formData();
  const eventId = String(formData.get("eventId") || "");
  const ticketTierId = String(formData.get("ticketTierId") || "");

  if (!eventId || !ticketTierId) {
    return NextResponse.json({ error: "Missing ticket details" }, { status: 400 });
  }

  const supabase = await createClient(cookies());
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: ticketTier } = await supabase
    .from("ticket_tiers")
    .select("id, name, price_cents, currency, event_id, is_active")
    .eq("id", ticketTierId)
    .eq("event_id", eventId)
    .single();

  if (!ticketTier || !ticketTier.is_active) {
    return NextResponse.json({ error: "Ticket tier not available" }, { status: 400 });
  }

  const { data: event } = await supabase
    .from("events")
    .select("id, title")
    .eq("id", eventId)
    .single();

  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }

  const { data: existingRegistration } = await supabase
    .from("event_registrations")
    .select("id, ticket_status")
    .eq("event_id", eventId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existingRegistration?.ticket_status === "paid") {
    return NextResponse.json(
      { error: "Ticket already purchased" },
      { status: 400 },
    );
  }

  const origin = request.headers.get("origin") || "http://localhost:3000";

  const { data: attendeeRecord } = await supabase
    .from("attendees")
    .upsert(
      {
        user_id: user.id,
        full_name: user.user_metadata?.full_name ?? user.email,
        email: user.email,
      },
      { onConflict: "user_id" },
    )
    .select("id")
    .single();

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email ?? undefined,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: (ticketTier.currency || "usd").toLowerCase(),
          unit_amount: ticketTier.price_cents ?? 0,
          product_data: {
            name: `${event.title} · ${ticketTier.name}`,
          },
        },
      },
    ],
    success_url: `${origin}/events/${eventId}?success=1`,
    cancel_url: `${origin}/events/${eventId}?canceled=1`,
    metadata: {
      eventId,
      ticketTierId,
      userId: user.id,
    },
  });

  if (checkoutSession?.id) {
    await supabase.from("event_registrations").upsert({
      event_id: eventId,
      user_id: user.id,
      attendee_id: attendeeRecord?.id ?? null,
      ticket_tier_id: ticketTierId,
      ticket_status: "pending",
      stripe_checkout_session_id: checkoutSession.id,
      currency: ticketTier.currency ?? "usd",
      amount_paid_cents: ticketTier.price_cents ?? 0,
    });
  }

  if (!checkoutSession.url) {
    return NextResponse.json(
      { error: "Unable to create Stripe checkout session." },
      { status: 500 },
    );
  }

  return NextResponse.redirect(checkoutSession.url, { status: 303 });
}
