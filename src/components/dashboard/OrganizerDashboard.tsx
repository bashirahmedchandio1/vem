"use client";

import {
  CalendarDays,
  Users,
  BarChart3,
  CalendarPlus,
  Megaphone,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import CreateEventDialog from "@/components/dashboard/CreateEventDialog";
import { format } from "date-fns";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface OrganizerDashboardProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  events: any[];
}

export default function OrganizerDashboard({ user, events }: OrganizerDashboardProps) {
  const totalEvents = events.length;
  const upcomingEventsCount = events.filter(e => new Date(e.starts_at) > new Date()).length;
  const totalAttendees = events.reduce((acc, e) => acc + (e.registrations?.[0]?.count || 0), 0);

  // Calculate total revenue from all registrations
  // Note: registrations[0].amount_paid_cents only works if grouped by event, 
  // but Supabase join for count returns an object. 
  // We need to be careful with how the data is structured.
  // Given the query, e.registrations is likely an array of objects.
  const totalRevenueCents = events.reduce((acc, e) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const eventRevenue = e.registrations?.reduce((sum: number, reg: any) => sum + (reg.amount_paid_cents || 0), 0) || 0;
    return acc + eventRevenue;
  }, 0);

  const totalRevenue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(totalRevenueCents / 100);

  const stats = [
    {
      title: "Total Events",
      value: totalEvents.toString(),
      change: "Lifetime active",
      icon: CalendarDays,
    },
    {
      title: "Upcoming Events",
      value: upcomingEventsCount.toString(),
      change: "Scheduled",
      icon: CalendarPlus,
    },
    {
      title: "Total Attendees",
      value: totalAttendees > 1000 ? `${(totalAttendees / 1000).toFixed(1)}k` : totalAttendees.toString(),
      change: "Registered users",
      icon: Users,
    },
    {
      title: "Gross Revenue",
      value: totalRevenue,
      change: "Total earnings",
      icon: BarChart3,
    },
  ];

  const getGreetingName = (name?: string | null, email?: string | null) => {
    const trimmed = name?.trim();
    if (trimmed) return trimmed.split(/\s+/)[0];
    const emailValue = email?.trim();
    if (!emailValue) return "there";
    return emailValue.split("@")[0] || "there";
  };

  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-[#b00b31]">
          Dashboard overview
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              Welcome back, {getGreetingName(user?.name, user?.email)}
            </h1>
            <p className="text-sm text-gray-600">
              Here is the latest on your virtual event program.
            </p>
          </div>
          <CreateEventDialog triggerLabel="Create New Event" size="lg" />
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-gray-200">
              <CardHeader className="flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                  <Icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-gray-900">
                  {stat.value}
                </div>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Monitor key events and attendee counts.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            {events.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CalendarDays className="h-12 w-12 text-gray-200 mb-4" />
                <p className="text-gray-500 font-medium">No events created yet.</p>
                <p className="text-xs text-gray-400 mt-1">Start by creating your first virtual experience.</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Attendees</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.slice(0, 5).map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium text-gray-900">
                        {event.title}
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {event.starts_at ? format(new Date(event.starts_at), "MMM d, yyyy") : "TBD"}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn(
                            "border-none uppercase text-[10px] font-bold tracking-wider",
                            event.status === "published"
                              ? "bg-emerald-100 text-emerald-700"
                              : event.status === "pending"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-gray-100 text-gray-600 shadow-none border-none"
                          )}
                        >
                          {event.status === "published" ? "Live" : event.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-gray-600">
                        {event.registrations?.[0]?.count || 0}
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href={`/events/${event.id}`}>
                          <Button variant="outline" size="sm" className="mr-2">
                            View
                          </Button>
                        </Link>
                        <Button
                          size="sm"
                          className="bg-[#b00b31] text-white hover:bg-[#900a28]"
                        >
                          Manage
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Quick Create Event</CardTitle>
              <CardDescription>
                Launch a new event with AI-assisted setup.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-col gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4">
                <div className="flex items-center gap-3 text-sm font-semibold text-gray-800">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                    <CalendarPlus className="h-4 w-4" />
                  </span>
                  Create New Event
                </div>
                <p className="text-sm text-gray-600">
                  Build your agenda, invite speakers, and launch registration in
                  minutes.
                </p>
                <CreateEventDialog triggerLabel="Start setup" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Platform Tips</CardTitle>
              <CardDescription>Get the most out of our tools.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold text-gray-900">
                  <span className="flex items-center gap-2">
                    <Megaphone className="h-4 w-4 text-[#b00b31]" />
                    Real-time Chat Enabled
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  Engage your audience with live chat, Q&A, and polls in the Virtual Room.
                </p>
              </div>
              <Button variant="outline" className="w-full">
                View User Guide
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
