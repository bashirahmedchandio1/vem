"use client";

import { Check, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TicketTier {
  id: string;
  name: string;
  description?: string | null;
  priceCents: number;
  currency: string;
  quantity?: number | null;
}

interface TicketTierCardProps {
  tier: TicketTier;
  onSelect: (tierId: string) => void;
  isLoading?: boolean;
}

export default function TicketTierCard({
  tier,
  onSelect,
  isLoading,
}: TicketTierCardProps) {
  const price = (tier.priceCents / 100).toLocaleString(undefined, {
    style: "currency",
    currency: tier.currency || "USD",
  });

  return (
    <Card className="flex flex-col border-2 border-gray-200 dark:border-gray-800 transition-all hover:border-[#b00b31]/50 shadow-sm overflow-hidden">
      <CardHeader className="bg-gray-50/50 dark:bg-slate-900/50 pb-6 border-b border-gray-100 dark:border-gray-800">
        <div className="flex justify-between items-start mb-2">
          <Badge className="bg-[#b00b31] hover:bg-[#b00b31]">TICKET</Badge>
          <Ticket className="h-5 w-5 text-[#b00b31]" />
        </div>
        <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">
          {tier.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-4 pt-6">
        <div className="text-3xl font-bold text-gray-900 dark:text-white">
          {price === "$0.00" ? "Free" : price}
        </div>
        {tier.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {tier.description}
          </p>
        )}
        <ul className="space-y-2">
          <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Check className="h-4 w-4 text-emerald-500" />
            Full access to virtual room
          </li>
          <li className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Check className="h-4 w-4 text-emerald-500" />
            Access to all session recordings
          </li>
        </ul>
      </CardContent>
      <CardFooter className="pt-2">
        <Button 
          className="w-full bg-[#b00b31] hover:bg-[#900a28] text-white"
          onClick={() => onSelect(tier.id)}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Register Now"}
        </Button>
      </CardFooter>
    </Card>
  );
}
