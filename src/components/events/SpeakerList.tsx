"use client";

import { User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Speaker {
  id: string;
  fullName: string;
  title?: string | null;
  company?: string | null;
  photoUrl?: string | null;
  bio?: string | null;
}

interface SpeakerListProps {
  speakers: Speaker[];
}

export default function SpeakerList({ speakers }: SpeakerListProps) {
  if (speakers.length === 0) {
    return (
      <p className="text-gray-500 text-sm">No speakers listed for this event.</p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {speakers.map((speaker) => (
        <div key={speaker.id} className="flex items-start gap-4 p-4 border border-gray-100 dark:border-gray-800 rounded-xl bg-white dark:bg-slate-900 shadow-sm transition-all hover:shadow-md">
          <Avatar className="h-16 w-16 border-2 border-[#b00b31]/10">
            <AvatarImage src={speaker.photoUrl || ""} alt={speaker.fullName} />
            <AvatarFallback className="bg-[#b00b31]/5 text-[#b00b31]">
              <User className="h-8 w-8" />
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="font-semibold text-gray-900 dark:text-white leading-tight">
              {speaker.fullName}
            </h4>
            <div className="text-xs font-medium text-[#b00b31]">
              {[speaker.title, speaker.company].filter(Boolean).join(", ")}
            </div>
            {speaker.bio && (
              <p className="line-clamp-2 text-xs text-gray-600 dark:text-gray-400 mt-1">
                {speaker.bio}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
