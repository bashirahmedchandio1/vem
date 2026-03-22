"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface EventCardProps {
  id: string;
  title: string;
  description?: string | null;
  startsAt?: string | null;
  locationName?: string | null;
  category?: string | null;
  bannerUrl?: string | null;
}

export default function EventCard({
  id,
  title,
  description,
  startsAt,
  locationName,
  category,
  bannerUrl,
}: EventCardProps) {
  const formattedDate = startsAt 
    ? format(new Date(startsAt), "MMM d, yyyy • h:mm a")
    : "TBD";

  return (
    <Card className="group overflow-hidden border-gray-200 transition-all hover:shadow-lg dark:border-gray-800">
      <Link href={`/events/${id}`}>
        <div className="relative h-48 w-full overflow-hidden">
          {bannerUrl ? (
            <Image
              src={bannerUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-100 dark:bg-gray-800">
              <Calendar className="h-12 w-12 text-gray-400" />
            </div>
          )}
          {category && (
            <Badge className="absolute left-4 top-4 bg-white/90 text-[#b00b31] hover:bg-white dark:bg-slate-900/90">
              {category}
            </Badge>
          )}
        </div>
        <CardHeader className="pb-2">
          <h3 className="line-clamp-1 text-lg font-semibold text-gray-900 dark:text-white group-hover:text-[#b00b31] transition-colors">
            {title}
          </h3>
        </CardHeader>
        <CardContent className="space-y-3 pb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="h-4 w-4 text-[#b00b31]" />
            {formattedDate}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <MapPin className="h-4 w-4 text-[#b00b31]" />
            {locationName || "Virtual"}
          </div>
          {description && (
            <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}
        </CardContent>
      </Link>
    </Card>
  );
}
