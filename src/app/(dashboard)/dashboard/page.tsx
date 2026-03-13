import type { Metadata } from "next";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import {
  CalendarDays,
  Users,
  Mic2,
  BarChart3,
  ArrowUpRight,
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

export const metadata: Metadata = {
  title: "Overview",
  description: "Dashboard overview for your virtual event program.",
  alternates: { canonical: "/dashboard" },
};


const getGreetingName = (name?: string | null, email?: string | null) => {
  const trimmed = name?.trim();
  if (trimmed) return trimmed.split(/\s+/)[0];
  const emailValue = email?.trim();
  if (!emailValue) return "there";
  return emailValue.split("@")[0] || "there";
};

const stats = [
  {
    title: "Total Events",
    value: "128",
    change: "+12%",
    icon: CalendarDays,
  },
  {
    title: "Upcoming Events",
    value: "12",
    change: "+4 this month",
    icon: CalendarPlus,
  },
  {
    title: "Total Attendees",
    value: "18.4k",
    change: "+9%",
    icon: Users,
  },
  {
    title: "Total Speakers",
    value: "320",
    change: "+24",
    icon: Mic2,
  },
];

const upcomingEvents = [
  {
    name: "Global Innovation Summit",
    date: "Apr 18, 2026",
    status: "Live",
    attendees: "4,320",
  },
  {
    name: "Product Leaders Live",
    date: "May 02, 2026",
    status: "Scheduled",
    attendees: "1,150",
  },
  {
    name: "Cloud Week 2026",
    date: "May 22, 2026",
    status: "Scheduled",
    attendees: "3,540",
  },
  {
    name: "Startup Demo Day",
    date: "Jun 05, 2026",
    status: "Draft",
    attendees: "620",
  },
];

const activities = [
  {
    title: "New event created",
    description: "Global Innovation Summit added to your calendar.",
    time: "2 hours ago",
  },
  {
    title: "Speaker added",
    description: "Priya Patel confirmed for the keynote session.",
    time: "6 hours ago",
  },
  {
    title: "Attendee milestone",
    description: "Product Leaders Live surpassed 1,000 registrations.",
    time: "Yesterday",
  },
];

const announcements = [
  {
    title: "AI scheduling engine upgrade",
    date: "Mar 10, 2026",
    message: "New conflict detection rules reduce overlap by 30%.",
  },
  {
    title: "New sponsor booths",
    date: "Mar 05, 2026",
    message: "Showcase partners with immersive expo templates.",
  },
];

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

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
                {upcomingEvents.map((event) => (
                  <TableRow key={event.name}>
                    <TableCell className="font-medium text-gray-900">
                      {event.name}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {event.date}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          event.status === "Live"
                            ? "bg-emerald-100 text-emerald-700"
                            : event.status === "Scheduled"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                        }
                      >
                        {event.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {event.attendees}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm" className="mr-2">
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="mr-2">
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        className="bg-[#b00b31] text-white hover:bg-[#900a28]"
                      >
                        Open
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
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
              <CardTitle>Announcements</CardTitle>
              <CardDescription>Latest platform updates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              {announcements.map((announcement) => (
                <div key={announcement.title} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-semibold text-gray-900">
                    <span className="flex items-center gap-2">
                      <Megaphone className="h-4 w-4 text-[#b00b31]" />
                      {announcement.title}
                    </span>
                    <span className="text-xs text-gray-500">
                      {announcement.date}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {announcement.message}
                  </p>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                View all announcements
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions across your team.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={activity.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b00b31]/10 text-[#b00b31]">
                      <BarChart3 className="h-4 w-4" />
                    </span>
                    {index < activities.length - 1 && (
                      <span className="h-full w-px bg-gray-200" />
                    )}
                  </div>
                  <div className="space-y-1 pb-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-600">
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Performance Snapshot</CardTitle>
            <CardDescription>Highlights from the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">
                Average session rating
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-semibold text-gray-900">4.7</span>
                <Badge className="bg-emerald-100 text-emerald-700">
                  +0.3
                </Badge>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">
                Engagement uplift
              </p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-semibold text-gray-900">18%</span>
                <Badge className="bg-blue-100 text-blue-700">+4%</Badge>
              </div>
            </div>
            <Button className="w-full bg-[#b00b31] text-white hover:bg-[#900a28]">
              View analytics
              <ArrowUpRight />
            </Button>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
