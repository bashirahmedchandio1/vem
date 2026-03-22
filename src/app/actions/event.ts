"use server";

import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function createEventAction(formData: FormData) {
  const supabase = await createClient(cookies());

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to create an event." };
  }

  const title = formData.get("title") as string;
  const starts_at = formData.get("date") as string;
  const category = formData.get("format") as string;

  if (!title || !starts_at) {
    return { error: "Event name and date are required." };
  }

  // Insert the event
  const { data: newEvent, error: eventError } = await supabase
    .from("events")
    .insert({
      title,
      starts_at: new Date(starts_at).toISOString(),
      category,
      status: "published",
      organizer_id: user.id,
    })
    .select("id")
    .single();

  if (eventError || !newEvent) {
    console.error("Failed to create event:", eventError);
    return { error: "Failed to create the event." };
  }

  // Retrieve Stripe test price from env variables
  const stripePriceId = process.env.STRIPE_PRICE_STARTER || "price_1TASDl7E20raWHHEaKEmUPiR";

  // Insert a generic Ticket Tier to allow purchases for end-to-end testing
  const { error: tierError } = await supabase
    .from("ticket_tiers")
    .insert({
      event_id: newEvent.id,
      name: "General Admission",
      description: "Standard access to the event.",
      price_cents: 4900, // $49.00
      currency: "USD",
      stripe_price_id: stripePriceId,
      is_active: true,
    });

  if (tierError) {
    console.error("Failed to create ticket tier:", tierError);
    return { error: "Event created, but failed to setup ticketing." };
  }

  revalidatePath("/dashboard");
  return { success: true, eventId: newEvent.id };
}
