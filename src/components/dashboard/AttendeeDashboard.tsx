"use client";

import { Calendar, Ticket, Heart, Search, Bell, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import EventCard from "@/components/events/EventCard";

interface AttendeeDashboardProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  registrations: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recommendedEvents: any[];
}

export default function AttendeeDashboard({
  user,
  registrations,
  recommendedEvents,
}: AttendeeDashboardProps) {
  const getGreetingName = (name?: string | null, email?: string | null) => {
    const trimmed = name?.trim();
    if (trimmed) return trimmed.split(/\s+/)[0];
    const emailValue = email?.trim();
    if (!emailValue) return "there";
    return emailValue.split("@")[0] || "there";
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between py-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {getGreetingName(user.name, user.email)}!
          </h1>
          <p className="text-gray-500 mt-1">
            You have {registrations.length} upcoming events this week.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" className="rounded-full">
            <Settings className="h-5 w-5" />
          </Button>
          <Link href="/events">
            <Button className="bg-[#b00b31] hover:bg-[#900a28]">
              Browse Events
            </Button>
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* My Tickets Section */}
        <div className="lg:col-span-2 space-y-6">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Ticket className="h-5 w-5 text-[#b00b31]" />
                Upcoming Events
              </h2>
              <Link href="/tickets" className="text-sm text-[#b00b31] font-medium hover:underline">
                View all tickets
              </Link>
            </div>
            
            {registrations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {registrations.map((reg) => (
                  <EventCard
                    key={reg.events.id}
                    id={reg.events.id}
                    title={reg.events.title}
                    startsAt={reg.events.starts_at}
                    locationName={reg.events.location_name}
                    category={reg.events.category}
                    bannerUrl={reg.events.banner_url}
                  />
                ))}
              </div>
            ) : (
              <Card className="border-dashed border-2 bg-gray-50/50 dark:bg-slate-900/50 border-gray-200 dark:border-gray-800">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Calendar className="h-10 w-10 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-center max-w-xs mb-6">
                    You haven&apos;t registered for any events yet. Discover amazing virtual experiences today!
                  </p>
                  <Link href="/events">
                    <Button variant="outline" className="border-[#b00b31] text-[#b00b31] hover:bg-[#b00b31] hover:text-white">
                      Explore Events
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </section>

          {/* Recommended Section */}
          <section>
            <div className="flex items-center justify-between mb-4 mt-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Heart className="h-5 w-5 text-[#b00b31]" />
                Recommended for You
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedEvents.map((event) => (
                <EventCard
                  key={event.id}
                  id={event.id}
                  title={event.title}
                  startsAt={event.starts_at}
                  category={event.category}
                  bannerUrl={event.banner_url}
                  description={event.description}
                />
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="border-gray-100 dark:border-gray-800 shadow-sm bg-white dark:bg-slate-950">
            <CardHeader>
              <CardTitle className="text-lg">Discovery Hub</CardTitle>
              <CardDescription>Find your next big experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search workshops..." 
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-100 dark:border-gray-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#b00b31]" 
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {["Tech", "Marketing", "Design", "Startup", "AI"].map((cat) => (
                  <Badge 
                    key={cat} 
                    variant="default" 
                    className="cursor-pointer hover:bg-[#b00b31] hover:text-white transition-colors"
                  >
                    {cat}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#b00b31] text-white overflow-hidden relative">
            <CardHeader>
              <CardTitle className="text-lg">VIP Experience</CardTitle>
              <CardDescription className="text-white/80">Get exclusive access to all premium events</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-white text-[#b00b31] hover:bg-gray-100">
                Upgrade to Pro
              </Button>
            </CardContent>
            <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-white/10" />
          </Card>
        </div>

      </div>
    </div>
  );
}
