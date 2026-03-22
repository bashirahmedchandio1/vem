import VirtualRoom from "@/components/events/VirtualRoom";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { getServerUser } from "@/lib/auth";
import { notFound } from "next/navigation";

export default async function VirtualRoomPage({ params }: { params: { id: string } }) {
  const { user } = await getServerUser();
  const supabase = await createClient(cookies());

  const { data: event } = await supabase
    .from("events")
    .select("*, organizer:profiles!events_organizer_id_fkey(*)")
    .eq("id", params.id)
    .single();

  if (!event) {
    notFound();
  }

  // Check if user has a ticket/registration for this event
  const { data: registration } = await supabase
    .from("event_registrations")
    .select("*")
    .eq("event_id", params.id)
    .eq("user_id", user?.id)
    .single();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isOrganizer = user?.id === event.organizer_id || (user as any)?.role === "admin";

  // If not organizer and no registration, they shouldn't be here (middleware should catch, but double check)
  // However, for demo/dev, we might allow it. 
  // Requirement: "Join live event room" usually means for ticket holders.

  return (
    <VirtualRoom 
      event={event} 
      user={user} 
      isOrganizer={isOrganizer}
      hasAccess={!!registration || isOrganizer}
    />
  );
}
