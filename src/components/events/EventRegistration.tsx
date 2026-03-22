"use client";

import { useState } from "react";
import TicketTierCard from "./TicketTierCard";
import { Info } from "lucide-react";

interface TicketTier {
  id: string;
  name: string;
  description?: string | null;
  price_cents: number;
  currency: string;
  stripe_price_id: string;
}

interface EventRegistrationProps {
  eventId: string;
  ticketTiers: TicketTier[];
}

export default function EventRegistration({ eventId, ticketTiers }: EventRegistrationProps) {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleSelectTier = async (tier: TicketTier) => {
    setIsLoading(tier.id);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: tier.stripe_price_id,
          eventId: eventId,
          tierId: tier.id,
        }),
      });

      const data = await response.json();
      
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Checkout session creation failed.");
        setIsLoading(null);
      }
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("An unexpected error occurred. Please try again.");
      setIsLoading(null);
    }
  };

  return (
    <div className="sticky top-24 p-6 rounded-3xl border border-[#b00b31]/10 bg-[#b00b31]/5 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <Info className="h-5 w-5 text-[#b00b31]" />
        Tickets
      </h2>
      <div className="space-y-4">
        {ticketTiers.length > 0 ? (
          ticketTiers.map((tier) => (
            <TicketTierCard 
              key={tier.id} 
              tier={{
                id: tier.id,
                name: tier.name,
                description: tier.description,
                priceCents: tier.price_cents,
                currency: tier.currency || "USD"
              }} 
              onSelect={() => handleSelectTier(tier)}
              isLoading={isLoading === tier.id}
            />
          ))
        ) : (
          <p className="text-gray-500 text-sm italic">Registration details coming soon.</p>
        )}
      </div>
    </div>
  );
}
