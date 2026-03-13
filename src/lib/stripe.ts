import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

export const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: "2024-06-20",
    })
  : null;

export const stripeConfig = {
  starterPriceId: process.env.STRIPE_PRICE_STARTER,
  proPriceId: process.env.STRIPE_PRICE_PRO,
  enterprisePriceId: process.env.STRIPE_PRICE_ENTERPRISE,
};
