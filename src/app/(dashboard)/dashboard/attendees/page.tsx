import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import {
  CalendarDays,
  Mail,
  MessageSquareText,
  Users,
} from "lucide-react";

import { createClient } from "@/utils/supabase/server";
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

export const metadata: Metadata = {
  title: "Attendees",
  description: "Manage registrations, ticket status, and networking suggestions.",
  alternates: { canonical: "/dashboard/attendees" },
};

export const dynamic = "force-dynamic";

type Attendee = {
  id: string;
  full_name: string;
  email?: string | null;
  company?: string | null;
  title?: string | null;
};

type EventInfo = {
  id: string;
  title: string;
  starts_at?: string | null;
};

type RegistrationRow = {
  id: string;
  ticket_status?: string | null;
  created_at?: string | null;
  checked_in_at?: string | null;
  attendees: Attendee[] | null;
  events: EventInfo[] | null;
};

const formatDate = (value?: string | null) => {
  if (!value) return "--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
};

const normalizeEvent = (event: RegistrationRow["events"]) =>
  Array.isArray(event) ? event[0] ?? null : null;

const normalizeAttendee = (attendee: RegistrationRow["attendees"]) =>
  Array.isArray(attendee) ? attendee[0] ?? null : null;

export default async function AttendeesPage() {
  const supabase = await createClient(cookies());

  const { data: registrations } = await supabase
    .from("event_registrations")
    .select(
      "id, ticket_status, created_at, checked_in_at, attendees(id, full_name, email, company, title), events(id, title, starts_at)",
    )
    .order("created_at", { ascending: false })
    .limit(50);

  const rows = (registrations ?? []) as RegistrationRow[];

  const totalRegistrations = rows.length;
  const checkedInCount = rows.filter((item) => Boolean(item.checked_in_at))
    .length;

  const upcomingEventMap = new Map<string, number>();
  rows.forEach((row) => {
    const eventInfo = normalizeEvent(row.events);
    if (!eventInfo?.title) return;
    upcomingEventMap.set(
      eventInfo.title,
      (upcomingEventMap.get(eventInfo.title) ?? 0) + 1,
    );
  });

  const networkingSuggestions = Array.from(upcomingEventMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([title, count]) => ({ title, count }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-[#b00b31]">Attendees</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              Attendee management
            </h1>
            <p className="text-sm text-gray-600">
              Track registrations, ticket status, and networking opportunities.
            </p>
          </div>
          <Button asChild className="bg-[#b00b31] text-white hover:bg-[#900a28]">
            <Link href="/dashboard/events">
              <CalendarDays />
              View events
            </Link>
          </Button>
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Total registrations</CardTitle>
            <CardDescription>Across all upcoming events.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-3xl font-semibold text-gray-900">
              {totalRegistrations}
            </p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Checked in</CardTitle>
            <CardDescription>Attendees who joined live.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-3xl font-semibold text-gray-900">
              {checkedInCount}
            </p>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Networking momentum</CardTitle>
            <CardDescription>Most active event groups.</CardDescription>
          </CardHeader>
          <CardContent className="pt-0 space-y-3 text-sm text-gray-600">
            {networkingSuggestions.length === 0 && (
              <p className="text-sm text-gray-600">
                No networking signals yet. Register attendees to see suggestions.
              </p>
            )}
            {networkingSuggestions.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3"
              >
                <span className="text-gray-900 font-semibold">{item.title}</span>
                <Badge className="bg-[#b00b31]/10 text-[#b00b31]">
                  {item.count} registrations
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle>Attendee list</CardTitle>
          <CardDescription>
            Recent registrations with ticket status and contact info.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Attendee</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Registered</TableHead>
                <TableHead>Contact</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const eventInfo = normalizeEvent(row.events);
                const attendee = normalizeAttendee(row.attendees);
                return (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium text-gray-900">
                      <div>
                        {attendee?.full_name ?? "Attendee"}
                        <p className="text-xs text-gray-500">
                          {attendee?.title ?? ""}
                          {attendee?.company ? ` * ${attendee.company}` : ""}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {eventInfo?.title ?? "--"}
                      <p className="text-xs text-gray-400">
                        {formatDate(eventInfo?.starts_at)}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          row.ticket_status === "checked_in"
                            ? "bg-emerald-100 text-emerald-700"
                            : row.ticket_status === "cancelled"
                              ? "bg-gray-100 text-gray-600"
                              : row.ticket_status === "vip"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-blue-100 text-blue-700"
                        }
                      >
                        {row.ticket_status ?? "registered"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {formatDate(row.created_at)}
                    </TableCell>
                    <TableCell>
                      {attendee?.email ? (
                        <Button asChild size="sm" variant="outline">
                          <Link href={`mailto:${attendee.email}`}>
                            <Mail />
                            Email
                          </Link>
                        </Button>
                      ) : (
                        <span className="text-xs text-gray-400">--</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-sm text-gray-500">
                    No attendee registrations yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Networking suggestions</CardTitle>
            <CardDescription>Suggested introductions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-0 text-sm text-gray-600">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
              <p className="font-semibold text-gray-900">Product leaders meetup</p>
              <p className="mt-1 text-xs text-gray-500">
                Pair attendees from product and growth tracks.
              </p>
              <Button variant="outline" size="sm" className="mt-3">
                <Users />
                Start group
              </Button>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
              <p className="font-semibold text-gray-900">Investor office hours</p>
              <p className="mt-1 text-xs text-gray-500">
                Match startup founders with investor attendees.
              </p>
              <Button variant="outline" size="sm" className="mt-3">
                <MessageSquareText />
                Send intro
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Ticket status</CardTitle>
            <CardDescription>Current registration mix.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-0 text-sm text-gray-600">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
              <span className="flex items-center gap-2 text-gray-900 font-semibold">
                <Users className="h-4 w-4 text-[#b00b31]" />
                Registered
              </span>
              <Badge className="bg-blue-100 text-blue-700">72%</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
              <span className="flex items-center gap-2 text-gray-900 font-semibold">
                <Users className="h-4 w-4 text-[#b00b31]" />
                VIP
              </span>
              <Badge className="bg-purple-100 text-purple-700">18%</Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
              <span className="flex items-center gap-2 text-gray-900 font-semibold">
                <Users className="h-4 w-4 text-[#b00b31]" />
                Cancelled
              </span>
              <Badge className="bg-gray-100 text-gray-600">10%</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Engagement actions</CardTitle>
            <CardDescription>Keep attendees active.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-0 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <MessageSquareText className="h-4 w-4 text-[#b00b31]" />
              Launch networking lounge reminders.
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#b00b31]" />
              Share attendee directory highlights.
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
