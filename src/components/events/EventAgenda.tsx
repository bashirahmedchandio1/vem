"use client";

import { Clock } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

interface Session {
  id: string;
  title: string;
  description?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
}

interface EventAgendaProps {
  sessions: Session[];
}

export default function EventAgenda({ sessions }: EventAgendaProps) {
  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 border border-dashed border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50/50 dark:bg-slate-900/50">
        <Clock className="h-8 w-8 text-gray-400 mb-2" />
        <p className="text-gray-500 text-sm">No sessions scheduled yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {sessions.map((session, index) => {
        const startTime = session.startsAt ? format(new Date(session.startsAt), "h:mm a") : "TBD";
        const endTime = session.endsAt ? format(new Date(session.endsAt), "h:mm a") : "";
        
        return (
          <div key={session.id} className="relative flex gap-6 pb-6">
            {index < sessions.length - 1 && (
              <div className="absolute left-[2.25rem] top-10 h-full w-px bg-gray-200 dark:bg-gray-800" />
            )}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#b00b31]/10 text-[#b00b31] z-10">
              <Clock className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {session.title}
                </h4>
                <Badge variant="outline" className="text-[#b00b31] border-[#b00b31]/20 bg-[#b00b31]/5">
                  {startTime} {endTime ? `- ${endTime}` : ""}
                </Badge>
              </div>
              {session.description && (
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {session.description}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
