import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import {
  CalendarDays,
  MapPin,
  Mic2,
  PlusCircle,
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
  title: "Events",
  description: "Manage every event, speaker, and session in one place.",
  alternates: { canonical: "/dashboard/events" },
};

export const dynamic = "force-dynamic";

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

const formatTime = (value?: string | null) => {
  if (!value) return "--";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "--";
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
};

export default async function EventsPage() {
  const supabase = await createClient(cookies());

  const { data: events } = await supabase
    .from("events")
    .select("id, title, starts_at, ends_at, status")
    .order("starts_at", { ascending: true });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-[#b00b31]">Events</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              Event library
            </h1>
            <p className="text-sm text-gray-600">
              Manage every event, speaker, and session in one place.
            </p>
          </div>
          <Button asChild className="bg-[#b00b31] text-white hover:bg-[#900a28]">
            <Link href="/dashboard/events/new">
              <PlusCircle />
              Create event
            </Link>
          </Button>
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Upcoming events</CardTitle>
            <CardDescription>
              Track schedules, speakers, and readiness status.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Quick links</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(events ?? []).map((event) => (
                  <TableRow key={event.id}>
                    <TableCell className="font-medium text-gray-900">
                      {event.title}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      <div className="flex flex-col">
                        <span>{formatDate(event.starts_at)}</span>
                        <span className="text-xs text-gray-400">
                          {formatTime(event.starts_at)} - {formatTime(event.ends_at)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          event.status === "live"
                            ? "bg-emerald-100 text-emerald-700"
                            : event.status === "scheduled"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-600"
                        }
                      >
                        {event.status ?? "draft"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-2">
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/dashboard/events/${event.id}/speakers`}>
                            <Mic2 />
                            Speakers
                          </Link>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/dashboard/events/${event.id}`}>
                            <CalendarDays />
                            Overview
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {(events ?? []).length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-sm text-gray-500">
                      No events yet. Create your first event to get started.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Pipeline summary</CardTitle>
              <CardDescription>Live readiness snapshot.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-sm text-gray-600">
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
                <span className="flex items-center gap-2 text-gray-900 font-semibold">
                  <Users className="h-4 w-4 text-[#b00b31]" />
                  Speakers confirmed
                </span>
                <Badge className="bg-emerald-100 text-emerald-700">68%</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
                <span className="flex items-center gap-2 text-gray-900 font-semibold">
                  <CalendarDays className="h-4 w-4 text-[#b00b31]" />
                  Sessions scheduled
                </span>
                <Badge className="bg-blue-100 text-blue-700">41%</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3">
                <span className="flex items-center gap-2 text-gray-900 font-semibold">
                  <MapPin className="h-4 w-4 text-[#b00b31]" />
                  Venue details
                </span>
                <Badge className="bg-amber-100 text-amber-700">Draft</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Next actions</CardTitle>
              <CardDescription>Stay ahead of your launch.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 pt-0 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#b00b31]" />
                Publish your event landing page.
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#b00b31]" />
                Invite speakers to submit bios.
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#b00b31]" />
                Finalize session rooms and streaming links.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

