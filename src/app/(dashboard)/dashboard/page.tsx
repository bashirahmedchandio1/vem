import type { Metadata } from "next";
import { getServerUser } from "@/lib/auth";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import AttendeeDashboard from "@/components/dashboard/AttendeeDashboard";
import OrganizerDashboard from "@/components/dashboard/OrganizerDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Dashboard overview for your virtual event experience.",
  alternates: { canonical: "/dashboard" },
};

export default async function DashboardPage() {
  const { user, role } = await getServerUser();
  const supabase = await createClient(cookies());

  if (!user) {
    return null; // Handled by middleware
  }

  if (role === "attendee") {
    // Fetch registered events for attendee
    const { data: registrations } = await supabase
      .from("event_registrations")
      .select("*, events(*)")
      .eq("user_id", user.id);

    // Fetch recommended events
    const { data: recommendedEvents } = await supabase
      .from("events")
      .select("*")
      .eq("status", "published")
      .limit(2);

    return (
      <AttendeeDashboard 
        user={user} 
        registrations={registrations || []} 
        recommendedEvents={recommendedEvents || []} 
      />
    );
  }

  // Organizer/Admin Dashboard - Fetch real data
  const { data: organizedEvents } = await supabase
    .from("events")
    .select(`
      *,
      registrations:event_registrations(count, amount_paid_cents)
    `)
    .eq("organizer_id", user.id)
    .order("starts_at", { ascending: true });

  return (
    <OrganizerDashboard 
      user={user} 
      events={organizedEvents || []} 
    />
  );
}
