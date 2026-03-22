/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import EventCard from "@/components/events/EventCard";
import EventFilters from "@/components/events/EventFilters";

interface EventDiscoveryProps {
  initialEvents: any[];
}

export default function EventDiscovery({ initialEvents }: EventDiscoveryProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string | null>("All");

  const categories = Array.from(
    new Set(initialEvents.map((e) => e.category).filter(Boolean))
  ) as string[];

  const filteredEvents = initialEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      (event.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchesCategory = !category || category === "All" || event.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <EventFilters
        categories={categories}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              id={event.id}
              title={event.title}
              startsAt={event.starts_at}
              locationName={event.location_name}
              category={event.category}
              bannerUrl={event.banner_url}
              description={event.description}
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-gray-50 dark:bg-slate-900 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800">
            <p className="text-gray-500">No events found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
