"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SubscriptionDetails {
  plan_name: string;
  status: string;
  amount: number;
  currency: string;
  interval: string;
  current_period_start: string;
  current_period_end: string;
  auto_renew: boolean;
  cancel_at?: string;
}

interface SubscriptionDetailsProps {
  subscription: SubscriptionDetails | null;
  onManageBilling?: () => void;
}

const formatCurrency = (amount: number, currency: string = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount / 100);
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const getStatusBadgeColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800";
    case "past_due":
      return "bg-red-100 text-red-800";
    case "cancelled":
      return "bg-gray-100 text-gray-800";
    case "paused":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-blue-100 text-blue-800";
  }
};

const getPlanFeatures = (planName: string) => {
  const features: Record<string, string[]> = {
    starter: [
      "Up to 5 active events",
      "Basic attendee analytics",
      "Community support",
    ],
    pro: [
      "Unlimited events",
      "Speaker and sponsor management",
      "Priority support",
    ],
    enterprise: [
      "Dedicated success manager",
      "Custom reporting",
      "SLA-backed support",
    ],
  };

  const key = planName?.toLowerCase().split(" ")[0] || "starter";
  return features[key] || [];
};

export function SubscriptionDetails({
  subscription,
  onManageBilling,
}: SubscriptionDetailsProps) {
  if (!subscription) {
    return (
      <Card className="border-gray-200 col-span-2">
        <CardHeader>
          <CardTitle>Current subscription</CardTitle>
          <CardDescription>
            No active subscription. Choose a plan below to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
            <p className="text-sm text-blue-800">
              Note: You are currently on a free trial with limited access.
              Upgrade to unlock all features and manage unlimited events.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const features = getPlanFeatures(subscription.plan_name);

  return (
    <Card className="border-gray-200 col-span-2">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{subscription.plan_name}</CardTitle>
            <CardDescription>
              Active since {formatDate(subscription.current_period_start)}
            </CardDescription>
          </div>
          <Badge className={getStatusBadgeColor(subscription.status)}>
            {subscription.status.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Billing
            </p>
            <p className="text-2xl font-semibold text-gray-900 mt-1">
              {formatCurrency(subscription.amount, subscription.currency)}
              <span className="text-sm text-gray-500 font-normal">
                /{subscription.interval}
              </span>
            </p>
          </div>

          <div className="rounded-lg bg-gray-50 p-4">
            <p className="text-xs uppercase tracking-wide text-gray-500">
              {subscription.auto_renew ? "Renews on" : "Expires on"}
            </p>
            <p className="text-lg font-semibold text-gray-900 mt-1">
              {formatDate(subscription.current_period_end)}
            </p>
          </div>
        </div>

        {features.length > 0 && (
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">
              Plan includes:
            </p>
            <ul className="space-y-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="text-sm text-gray-600 flex items-start"
                >
                  <span className="text-green-600 mr-2">*</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        {subscription.cancel_at && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-800">
              Warning: Subscription will be cancelled on{" "}
              <strong>{formatDate(subscription.cancel_at)}</strong>. Your plan
              will continue until then.
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <Button
            onClick={onManageBilling}
            className="bg-[#b00b31] text-white hover:bg-[#900a28]"
          >
            Manage billing
          </Button>
          <Button variant="outline">Download invoices</Button>
        </div>
      </CardContent>
    </Card>
  );
}
