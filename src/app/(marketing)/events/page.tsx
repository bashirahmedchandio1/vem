import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { Sparkles, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import EventCard from "@/components/events/EventCard";
import EventDiscovery from "@/components/events/EventDiscovery";

export const metadata = {
  title: "Discover Events",
  description: "Browse and filter upcoming virtual events.",
};

export default async function EventsPage() {
  const supabase = await createClient(cookies());

  // Fetch published events
  const { data: events, error } = await supabase
    .from("events")
    .select("*")
    .eq("status", "published")
    .order("starts_at", { ascending: true });

  if (error) {
    console.error("Error fetching events:", error);
  }

  const featuredEvents = events?.slice(0, 3) || [];
  const recommendedEvents = events?.slice(3, 5) || [];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-[#b00b31] hover:bg-[#b00b31] border-none text-md py-1 px-4">
            Discovery Hub
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-4xl mx-auto">
            Experience the Future of <span className="text-[#b00b31]">Virtual Events</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
            Discover workshops, conferences, and seminars from the world&apos;s leading creators and companies.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-24">
        
        {/* Featured Events */}
        {featuredEvents.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 flex items-center justify-center rounded-2xl bg-[#b00b31]/10 text-[#b00b31]">
                <Sparkles className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Today</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map((event) => (
                <EventCard
                  key={event.id}
                  id={event.id}
                  title={event.title}
                  startsAt={event.starts_at}
                  locationName={event.location_name}
                  category={event.category}
                  bannerUrl={event.banner_url}
                  description={event.description}
                />
              ))}
            </div>
          </section>
        )}

        {/* Categories / Search Section (Interactive) */}
        <section id="browse">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 flex items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Upcoming Events</h2>
              </div>
              <p className="text-gray-500">Global experiences at your fingertips.</p>
            </div>
          </div>
          
          <EventDiscovery initialEvents={events || []} />
        </section>

        {/* Recommendations / Mockup */}
        {recommendedEvents.length > 0 && (
          <section className="bg-gray-50 dark:bg-slate-900 rounded-[3rem] p-12 border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recommended for you</h2>
              <Badge variant="outline" className="text-xs uppercase tracking-widest border-gray-300">Personalized</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recommendedEvents.map((event) => (
                <div key={event.id} className="flex gap-6 items-center p-4 rounded-2xl bg-white dark:bg-slate-950 shadow-sm border border-gray-100 dark:border-gray-800 transition-all hover:shadow-md">
                   <div className="relative h-24 w-24 shrink-0 rounded-xl overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={event.banner_url || "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80"} 
                      alt={event.title}
                      className="object-cover h-full w-full"
                    />
                   </div>
                   <div>
                    <Badge className="mb-1 text-[10px] h-4 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 border-none">{event.category || "General"}</Badge>
                    <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1">{event.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1 mt-1">{event.description}</p>
                   </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
