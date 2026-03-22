import type { Metadata } from "next";
import { redirect } from "next/navigation";

import DashboardShell from "@/components/dashboard/DashboardShell";
import { getServerUser } from "@/lib/auth";
import { defaultAuthRole } from "@/lib/auth-roles";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: "%s | Dashboard",
  },
  description: "Manage events, speakers, attendees, and analytics.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, role } = await getServerUser();

  if (!user) {
    redirect("/sign-in");
  }

  // Allow all roles (attendee, organizer, admin) to access the dashboard shell.
  // Specific role-based checks can be done at the page level if needed.
  const normalizedRole = role ?? defaultAuthRole;

  return <DashboardShell role={normalizedRole}>{children}</DashboardShell>;
}
