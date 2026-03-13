import type { Metadata } from "next";
import {
  CalendarDays,
  Clock3,
  Globe,
  Image as ImageIcon,
  MapPin,
  Sparkles,
  Ticket,
  Users,
  Video,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "Create Event",
  description: "Create a new event and configure scheduling and branding.",
  alternates: { canonical: "/dashboard/events/new" },
};


const checklist = [
  "Add the event name and description",
  "Set the date, time, and timezone",
  "Define the streaming or venue details",
  "Upload a hero cover image",
  "Configure registration and pricing",
  "Publish and share with your audience",
];

export default function NewEventPage() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-[#b00b31]">Create event</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              New event setup
            </h1>
            <p className="text-sm text-gray-600">
              Capture the core details, then move on to speakers and agenda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-gray-100 text-gray-600">Draft</Badge>
            <Button variant="outline">Save draft</Button>
            <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
              Publish event
            </Button>
          </div>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Event details</CardTitle>
            <CardDescription>
              Fill in the essentials so your audience can discover and register.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 pt-0">
            <div className="grid gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <Sparkles className="h-4 w-4 text-[#b00b31]" />
                Basics
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="event-name">Event name</Label>
                  <Input
                    id="event-name"
                    placeholder="Global Innovation Summit"
                  />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="event-tagline">Tagline</Label>
                  <Input
                    id="event-tagline"
                    placeholder="A three-day deep dive into emerging tech"
                  />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="event-description">Description</Label>
                  <Textarea
                    id="event-description"
                    placeholder="Share the mission, audience, and what makes the event memorable."
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-category">Category</Label>
                  <Input id="event-category" placeholder="Tech conference" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-host">Host/Organizer</Label>
                  <Input id="event-host" placeholder="Nova Labs" />
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <CalendarDays className="h-4 w-4 text-[#b00b31]" />
                Schedule
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="event-date">Event date</Label>
                  <Input id="event-date" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-timezone">Time zone</Label>
                  <Input id="event-timezone" placeholder="GMT-5 (New York)" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-start">Start time</Label>
                  <Input id="event-start" type="time" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-end">End time</Label>
                  <Input id="event-end" type="time" />
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <Video className="h-4 w-4 text-[#b00b31]" />
                Location & access
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="event-format">Format</Label>
                  <Input id="event-format" placeholder="Virtual, hybrid, or in-person" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-room">Venue or room name</Label>
                  <Input id="event-room" placeholder="Hall A, Tech Center" />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="event-link">Streaming link</Label>
                  <Input id="event-link" placeholder="https://your-stream.com" />
                </div>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="event-address">Full address</Label>
                  <Input
                    id="event-address"
                    placeholder="123 Market Street, San Francisco, CA"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <Users className="h-4 w-4 text-[#b00b31]" />
                Registration
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="event-capacity">Capacity</Label>
                  <Input id="event-capacity" type="number" placeholder="1500" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-price">Ticket price (USD)</Label>
                  <Input id="event-price" type="number" placeholder="49" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="registration-open">Registration opens</Label>
                  <Input id="registration-open" type="date" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="registration-close">Registration closes</Label>
                  <Input id="registration-close" type="date" />
                </div>
              </div>
            </div>

            <div className="grid gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <ImageIcon className="h-4 w-4 text-[#b00b31]" />
                Branding
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="event-cover">Cover image URL</Label>
                  <Input
                    id="event-cover"
                    placeholder="https://images.yoursite.com/hero.jpg"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-theme">Theme color</Label>
                  <Input id="event-theme" placeholder="#b00b31" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event-domain">Custom event domain</Label>
                  <Input id="event-domain" placeholder="summit.novalabs.com" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-6">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock3 className="h-4 w-4 text-[#b00b31]" />
                Last saved just now
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">Save draft</Button>
                <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
                  Continue to agenda
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Launch checklist</CardTitle>
              <CardDescription>
                Complete the essentials before you go live.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm">
                <div className="flex items-center gap-2 font-semibold text-gray-900">
                  <Ticket className="h-4 w-4 text-[#b00b31]" />
                  Setup progress
                </div>
                <Badge className="bg-emerald-100 text-emerald-700">2/6</Badge>
              </div>
              <div className="mt-4 space-y-3">
                {checklist.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-700"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#b00b31]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="mt-4 w-full">
                Assign tasks
              </Button>
            </CardContent>
          </Card>

          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                This is how the public listing will look.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                    <Globe className="h-4 w-4" />
                  </span>
                  Virtual event
                </div>
                <h3 className="mt-3 text-lg font-semibold text-gray-900">
                  Global Innovation Summit
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  A future-ready gathering of builders, operators, and creators.
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <CalendarDays className="h-3.5 w-3.5 text-[#b00b31]" />
                    Jun 24, 2026
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock3 className="h-3.5 w-3.5 text-[#b00b31]" />
                    9:00 AM - 4:00 PM
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#b00b31]" />
                    Streaming worldwide
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                Upload a cover image to highlight your event on the landing page.
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
