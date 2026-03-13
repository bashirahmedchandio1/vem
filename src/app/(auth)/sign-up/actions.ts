"use server";

import { createStripeCustomer } from "@/lib/stripe-utils";

export async function createCustomerOnSignUp(
  userId: string,
  email: string,
  name?: string,
) {
  try {
    const customerId = await createStripeCustomer(userId, email, name);
    return { success: true, customerId };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error creating Stripe customer on signup:", error);
    // Don't block signup if Stripe customer creation fails
    return { success: false, error: message };
  }
}
