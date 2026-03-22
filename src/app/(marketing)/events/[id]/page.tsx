import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Calendar, MapPin, Users, Clock, Share2, Heart } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EventAgenda from "@/components/events/EventAgenda";
import SpeakerList from "@/components/events/SpeakerList";
import EventRegistration from "@/components/events/EventRegistration";

interface EventDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function EventPage({ params }: EventDetailsPageProps) {
  const { id } = await params;
  const supabase = await createClient(cookies());

  // Fetch event details
  const { data: event, error: eventError } = await supabase
    .from("events")
    .select("*")
    .eq("id", id)
    .single();

  if (eventError || !event) {
    notFound();
  }

  // Fetch sessions
  const { data: sessions } = await supabase
    .from("sessions")
    .select("*")
    .eq("event_id", id)
    .order("starts_at", { ascending: true });

  // Fetch speakers linked to this event
  const { data: eventSpeakers } = await supabase
    .from("event_speakers")
    .select("speakers (*)")
    .eq("event_id", id);
  
  const speakers = eventSpeakers?.map((es) => es.speakers).filter(Boolean) || [];

  // Fetch ticket tiers
  const { data: ticketTiers } = await supabase
    .from("ticket_tiers")
    .select("*")
    .eq("event_id", id)
    .eq("is_active", true)
    .order("price_cents", { ascending: true });

  const formattedDate = event.starts_at 
    ? format(new Date(event.starts_at), "EEEE, MMMM do, yyyy")
    : "TBD";
  
  const formattedTime = event.starts_at
    ? format(new Date(event.starts_at), "h:mm a")
    : "TBD";

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Banner / Hero Section */}
      <div className="relative h-[400px] w-full lg:h-[500px]">
        {event.banner_url ? (
          <Image
            src={event.banner_url}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#b00b31] to-[#60061b]" />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-7xl w-full px-4 pb-12 sm:px-6 lg:px-8">
            <Badge className="mb-4 bg-white/90 text-[#b00b31] hover:bg-white text-md py-1 px-3">
              {event.category || "General"}
            </Badge>
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl max-w-4xl">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Quick Info */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:bg-white dark:hover:bg-slate-950 border-white hover:border-gray-100 hover:shadow-md">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">Date and Time</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{formattedDate}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{formattedTime} onwards</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">Location</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{event.location_name || "Online (Virtual Room)"}</div>
                  <div className="text-xs text-[#b00b31] font-medium mt-1 uppercase tracking-wider">Access details provided after booking</div>
                </div>
              </div>
            </section>

            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">About this Event</h2>
              <div className="prose prose-slate dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                {event.description || "No description provided."}
              </div>
            </section>

            {/* Agenda */}
            <section className="p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                <Clock className="h-6 w-6 text-[#b00b31]" />
                Event Agenda
              </h2>
              <EventAgenda sessions={sessions || []} />
            </section>

            {/* Speakers */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                <Users className="h-6 w-6 text-[#b00b31]" />
                Featured Speakers
              </h2>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <SpeakerList speakers={speakers as any} />
            </section>
          </div>

          {/* Sidebar / Tickets */}
          <div className="space-y-8">
            <EventRegistration 
              eventId={id} 
              ticketTiers={(ticketTiers || []).map(t => ({
                id: t.id,
                name: t.name,
                description: t.description,
                price_cents: t.price_cents,
                currency: t.currency,
                stripe_price_id: t.stripe_price_id
              }))} 
            />

            <div className="mt-8 flex items-center justify-center gap-4 border-t border-gray-200 dark:border-gray-800 pt-6">
              <Button variant="outline" size="icon" className="rounded-full">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button className="flex-1 bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 dark:bg-slate-900 dark:text-white dark:border-gray-800">
                Contact Organizer
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
