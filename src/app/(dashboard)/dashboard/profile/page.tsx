import type { Metadata } from "next";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage your account profile and preferences.",
  alternates: { canonical: "/dashboard/profile" },
};

const getInitials = (name?: string | null, email?: string | null) => {
  const source = name?.trim() || email?.trim() || "User";
  const parts = source.split(/\s+/);
  const initials = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return initials || "U";
};

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm font-semibold text-[#b00b31]">Profile</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          User settings
        </h1>
        <p className="text-sm text-gray-600">
          Review your account details and preferences.
        </p>
      </div>

      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle>Account details</CardTitle>
          <CardDescription>Your identity information for the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
            <Avatar className="h-16 w-16">
              <AvatarFallback>{getInitials(user?.name, user?.email)}</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">Name</p>
                <p className="text-sm font-semibold text-gray-900">
                  {user?.name || "--"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">Email</p>
                <p className="text-sm font-semibold text-gray-900">
                  {user?.email || "--"}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
