import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Megaphone, PlusCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Announcements",
  description: "Share platform updates and program announcements.",
  alternates: { canonical: "/dashboard/announcements" },
};

const announcements = [
  {
    title: "AI scheduling engine upgrade",
    date: "Mar 10, 2026",
    category: "Platform",
    message: "New conflict detection rules reduce overlap by 30%.",
  },
  {
    title: "New sponsor booths",
    date: "Mar 05, 2026",
    category: "Sponsors",
    message: "Showcase partners with immersive expo templates.",
  },
  {
    title: "Speaker green room toolkit",
    date: "Feb 27, 2026",
    category: "Speakers",
    message: "Provide recording checklists and AV guidance in one place.",
  },
];

const tips = [
  "Draft a pre-event announcement schedule for speakers and attendees.",
  "Link announcements to sessions to boost engagement.",
  "Reuse announcement templates across event series.",
];

export default function AnnouncementsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-[#b00b31]">Announcements</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              Platform announcements
            </h1>
            <p className="text-sm text-gray-600">
              Keep teams aligned with release notes and program updates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">
              <CalendarDays />
              Schedule
            </Button>
            <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
              <PlusCircle />
              New announcement
            </Button>
          </div>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Latest updates</CardTitle>
            <CardDescription>
              Announcements that are visible to your event teams.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            {announcements.map((announcement) => (
              <div
                key={announcement.title}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                      <Megaphone className="h-4 w-4" />
                    </span>
                    {announcement.title}
                  </div>
                  <Badge className="bg-gray-100 text-gray-600">
                    {announcement.category}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  {announcement.message}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                  <span>{announcement.date}</span>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Announcements playbook</CardTitle>
              <CardDescription>
                Suggested ways to keep audiences informed.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-sm text-gray-600">
              {tips.map((tip) => (
                <div
                  key={tip}
                  className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3"
                >
                  <span className="mt-1 h-2 w-2 rounded-full bg-[#b00b31]" />
                  <span>{tip}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Related actions</CardTitle>
              <CardDescription>Quick links for your program.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard/events">Go to events</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard/analytics">View analytics</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
