import type { Metadata } from "next";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  CalendarDays,
  Clock3,
  Mail,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

export const dynamic = "force-dynamic";

type PageProps = {
  params: { eventId: string };
};

export function generateMetadata({ params }: PageProps): Metadata {
  return {
    title: "Speakers",
    description: "Manage speakers and session assignments for this event.",
    alternates: { canonical: `/dashboard/events/${params.eventId}/speakers` },
  };
}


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

const selectClassName =
  "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export default async function EventSpeakersPage({ params }: PageProps) {
  const supabase = await createClient(cookies());
  const eventId = params.eventId;

  const { data: event } = await supabase
    .from("events")
    .select("*")
    .eq("id", eventId)
    .maybeSingle();

  const { data: sessions } = await supabase
    .from("sessions")
    .select("id, title, starts_at, ends_at")
    .eq("event_id", eventId)
    .order("starts_at", { ascending: true });

  const { data: speakerDirectory } = await supabase
    .from("speakers")
    .select("*")
    .order("created_at", { ascending: false });

  const { data: eventSpeakers } = await supabase
    .from("event_speakers")
    .select("id, role, speakers(*)")
    .eq("event_id", eventId)
    .order("created_at", { ascending: false });

  const sessionIds = sessions?.map((session) => session.id) ?? [];
  const { data: sessionAssignments } = sessionIds.length
    ? await supabase
        .from("session_speakers")
        .select("session_id, speaker_id")
        .in("session_id", sessionIds)
    : { data: [] as { session_id: string; speaker_id: string }[] };

  const assignedSpeakerIds = new Set(
    (eventSpeakers ?? [])
      .map((item) => (item.speakers as { id?: string } | null)?.id)
      .filter(Boolean) as string[],
  );

  const availableSpeakers = (speakerDirectory ?? []).filter(
    (speaker) => !assignedSpeakerIds.has(speaker.id),
  );

  async function addSpeaker(formData: FormData) {
    "use server";

    const supabaseClient = await createClient(cookies());
    const payload = {
      full_name: String(formData.get("full_name") ?? "").trim(),
      title: String(formData.get("title") ?? "").trim() || null,
      company: String(formData.get("company") ?? "").trim() || null,
      email: String(formData.get("email") ?? "").trim() || null,
      bio: String(formData.get("bio") ?? "").trim() || null,
      photo_url: String(formData.get("photo_url") ?? "").trim() || null,
    };

    if (!payload.full_name) {
      return;
    }

    const { data, error } = await supabaseClient
      .from("speakers")
      .insert(payload)
      .select("id")
      .maybeSingle();

    if (error || !data?.id) {
      return;
    }

    await supabaseClient.from("event_speakers").insert({
      event_id: eventId,
      speaker_id: data.id,
      role: String(formData.get("role") ?? "").trim() || null,
    });

    revalidatePath(`/dashboard/events/${eventId}/speakers`);
  }

  async function assignSpeaker(formData: FormData) {
    "use server";

    const supabaseClient = await createClient(cookies());
    const speakerId = String(formData.get("speaker_id") ?? "").trim();

    if (!speakerId) return;

    await supabaseClient.from("event_speakers").insert({
      event_id: eventId,
      speaker_id: speakerId,
      role: String(formData.get("role") ?? "").trim() || null,
    });

    revalidatePath(`/dashboard/events/${eventId}/speakers`);
  }

  async function assignSession(formData: FormData) {
    "use server";

    const supabaseClient = await createClient(cookies());
    const sessionId = String(formData.get("session_id") ?? "").trim();
    const speakerId = String(formData.get("speaker_id") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim() || null;

    if (!sessionId || !speakerId) return;

    await supabaseClient.from("session_speakers").insert({
      session_id: sessionId,
      speaker_id: speakerId,
      role,
    });

    revalidatePath(`/dashboard/events/${eventId}/speakers`);
  }

  async function removeSpeaker(formData: FormData) {
    "use server";

    const supabaseClient = await createClient(cookies());
    const speakerId = String(formData.get("speaker_id") ?? "").trim();

    if (!speakerId) return;

    await supabaseClient
      .from("event_speakers")
      .delete()
      .eq("event_id", eventId)
      .eq("speaker_id", speakerId);

    if (sessionIds.length > 0) {
      await supabaseClient
        .from("session_speakers")
        .delete()
        .eq("speaker_id", speakerId)
        .in("session_id", sessionIds);
    }

    revalidatePath(`/dashboard/events/${eventId}/speakers`);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-sm font-semibold text-[#b00b31]">Speakers</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Speaker management
        </h1>
        <p className="text-sm text-gray-600">
          Add speakers, review profiles, and map them to sessions.
        </p>
      </div>

      <Card className="border-gray-200">
        <CardHeader className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Mic2 className="h-4 w-4 text-[#b00b31]" />
              {event?.title ?? "Event details"}
            </CardTitle>
            <CardDescription>
              {event?.starts_at ? formatDate(event.starts_at) : "--"} to{" "}
              {event?.ends_at ? formatDate(event.ends_at) : "--"}
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-gray-100 text-gray-600">
              {event?.status ?? "draft"}
            </Badge>
            <Badge className="bg-[#b00b31]/10 text-[#b00b31]">
              {eventSpeakers?.length ?? 0} speakers
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Add a speaker</CardTitle>
            <CardDescription>
              Create a new speaker profile and attach them to this event.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <form action={addSpeaker} className="grid gap-4">
              <input type="hidden" name="event_id" value={eventId} />
              <div className="grid gap-2">
                <Label htmlFor="full_name">Full name</Label>
                <Input id="full_name" name="full_name" placeholder="Priya Patel" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" placeholder="Chief Product Officer" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" name="company" placeholder="Nova Labs" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" placeholder="priya@novalabs.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="photo_url">Photo URL</Label>
                <Input id="photo_url" name="photo_url" placeholder="https://" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Event role</Label>
                <Input id="role" name="role" placeholder="Keynote speaker" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  name="bio"
                  placeholder="Short speaker biography and highlights."
                />
              </div>
              <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
                <PlusCircle />
                Add speaker
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Assign existing speaker</CardTitle>
            <CardDescription>
              Pull from your speaker directory.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <form action={assignSpeaker} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="speaker_id">Speaker</Label>
                <select id="speaker_id" name="speaker_id" className={selectClassName}>
                  <option value="">Select a speaker</option>
                  {availableSpeakers.map((speaker) => (
                    <option key={speaker.id} value={speaker.id}>
                      {speaker.full_name} {speaker.company ? `(${speaker.company})` : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="assign_role">Event role</Label>
                <Input
                  id="assign_role"
                  name="role"
                  placeholder="Panelist, host, moderator"
                />
              </div>
              <Button variant="outline">Attach speaker</Button>
            </form>
            <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
              Build your speaker directory once and reuse it across events.
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Speaker profiles</CardTitle>
            <CardDescription>
              Review who is confirmed for this event.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            {(eventSpeakers ?? []).length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-6 text-center text-sm text-gray-600">
                No speakers yet. Add your first speaker to get started.
              </div>
            ) : (
              (eventSpeakers ?? []).map((record) => {
                const speaker = record.speakers as unknown as {
                  id: string;
                  full_name: string;
                  title?: string | null;
                  company?: string | null;
                  email?: string | null;
                  photo_url?: string | null;
                  bio?: string | null;
                } | null;

                if (!speaker) return null;

                const assignedSessions = (sessionAssignments ?? []).filter(
                  (assignment) => assignment.speaker_id === speaker.id,
                );

                return (
                  <div
                    key={speaker.id}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                            <Users className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {speaker.full_name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {speaker.title ?? "Speaker"}
                              {speaker.company ? ` at ${speaker.company}` : ""}
                            </p>
                          </div>
                        </div>
                        {speaker.email && (
                          <p className="text-xs text-gray-500 flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5 text-[#b00b31]" />
                            {speaker.email}
                          </p>
                        )}
                        {speaker.bio && (
                          <p className="text-sm text-gray-600">{speaker.bio}</p>
                        )}
                        {record.role && (
                          <Badge className="bg-blue-100 text-blue-700">
                            {record.role}
                          </Badge>
                        )}
                      </div>
                      <form action={removeSpeaker}>
                        <input type="hidden" name="speaker_id" value={speaker.id} />
                        <Button variant="outline">Remove</Button>
                      </form>
                    </div>

                    <div className="mt-4 border-t border-gray-200 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Session assignments
                      </p>
                      {assignedSessions.length === 0 ? (
                        <p className="mt-2 text-sm text-gray-600">
                          No sessions assigned yet.
                        </p>
                      ) : (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {assignedSessions.map((assignment) => {
                            const session = sessions?.find(
                              (item) => item.id === assignment.session_id,
                            );
                            return (
                              <Badge
                                key={`${speaker.id}-${assignment.session_id}`}
                                className="bg-[#b00b31]/10 text-[#b00b31]"
                              >
                                {session?.title ?? "Session"}
                              </Badge>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Assign to session</CardTitle>
            <CardDescription>
              Link a speaker to a scheduled session.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <form action={assignSession} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="session_id">Session</Label>
                <select id="session_id" name="session_id" className={selectClassName}>
                  <option value="">Select a session</option>
                  {(sessions ?? []).map((session) => (
                    <option key={session.id} value={session.id}>
                      {session.title} ({formatTime(session.starts_at)} -
                      {formatTime(session.ends_at)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="speaker_assign">Speaker</Label>
                <select id="speaker_assign" name="speaker_id" className={selectClassName}>
                  <option value="">Select a speaker</option>
                  {(eventSpeakers ?? []).map((record) => {
                const speaker = record.speakers as unknown as {
                      id?: string;
                      full_name?: string | null;
                    } | null;
                    if (!speaker?.id) return null;
                    return (
                      <option key={speaker.id} value={speaker.id}>
                        {speaker.full_name}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="session_role">Session role</Label>
                <Input
                  id="session_role"
                  name="role"
                  placeholder="Moderator, host, panelist"
                />
              </div>
              <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
                Assign speaker
              </Button>
            </form>

            {(sessions ?? []).length === 0 && (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                Create sessions for this event to begin assignments.
              </div>
            )}

            <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-600">
              <div className="flex items-center gap-2 font-semibold text-gray-900">
                <CalendarDays className="h-4 w-4 text-[#b00b31]" />
                Session coverage
              </div>
              <div className="mt-2 space-y-2">
                {(sessions ?? []).map((session) => (
                  <div key={session.id} className="flex items-center justify-between">
                    <span>{session.title}</span>
                    <Badge className="bg-gray-100 text-gray-600">
                      {(sessionAssignments ?? []).filter(
                        (assignment) => assignment.session_id === session.id,
                      ).length} speakers
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle>Session roster</CardTitle>
          <CardDescription>
            Review who is assigned to each session.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Session</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Speakers</TableHead>
                <TableHead>Location</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(sessions ?? []).map((session) => {
                const speakerNames = (sessionAssignments ?? [])
                  .filter((assignment) => assignment.session_id === session.id)
                  .map((assignment) => {
                    const speaker = (eventSpeakers ?? [])
                      .map((record) => record.speakers)
                      .find(
                        (item) => (item as { id?: string } | null)?.id === assignment.speaker_id,
                      ) as unknown as { full_name?: string | null } | null;

                    return speaker?.full_name ?? null;
                  })
                  .filter(Boolean)
                  .join(", ");

                return (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium text-gray-900">
                      {session.title}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {formatTime(session.starts_at)} - {formatTime(session.ends_at)}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {speakerNames || "Unassigned"}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#b00b31]" />
                        Main stage
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {(sessions ?? []).length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-sm text-gray-500">
                    No sessions found for this event.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Speaker onboarding</CardTitle>
            <CardDescription>Keep preparation on track.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-0 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-[#b00b31]" />
              Send calendar invites once sessions are confirmed.
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#b00b31]" />
              Share speaker guidelines and AV requirements.
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Prep checklist</CardTitle>
            <CardDescription>Before you go live.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-0 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#b00b31]" />
              Confirm bios and headshots for all speakers.
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-[#b00b31]" />
              Finalize session agenda and publish the schedule.
            </div>
          </CardContent>
        </Card>
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Share updates with your team.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-0 text-sm text-gray-600">
            <Button variant="outline" className="w-full">
              Export speaker list
            </Button>
            <Button className="w-full bg-[#b00b31] text-white hover:bg-[#900a28]">
              Email speaker updates
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
