"use client";

import { useEffect, useState } from "react";
import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Clock,
  ExternalLink,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";
import { format } from "date-fns";

export default function EventsControlPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchEvents() {
      const { data, error } = await supabase
        .from("events")
        .select(`
          *,
          organizer:profiles!events_organizer_id_fkey(full_name)
        `)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setEvents(data.map(event => ({
          ...event,
          organizerName: event.organizer?.full_name || "Unknown",
          date: event.starts_at ? format(new Date(event.starts_at), "MMM d, yyyy") : "TBD",
          revenue: "$0", // Calculated below if needed
          attendees: 0    // Calculated below if needed
        })));
      }
      setLoading(false);
    }

    fetchEvents();
  }, [supabase]);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("events")
      .update({ status })
      .eq("id", id);
    
    if (!error) {
      setEvents(prev => prev.map(e => e.id === id ? { ...e, status } : e));
    }
  };

  const columns = [
    {
      header: "Event",
      accessorKey: "title",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-900 overflow-hidden shrink-0 border border-gray-100 dark:border-gray-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                    src={row.banner_url || `https://api.dicebear.com/7.x/identicon/svg?seed=${row.title}`} 
                    alt={row.title}
                    className="object-cover h-full w-full"
                />
            </div>
            <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-none mb-1 line-clamp-1">{row.title}</p>
                <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{row.organizerName}</span>
                    <ExternalLink className="h-3 w-3 text-gray-400" />
                </div>
            </div>
        </div>
      )
    },
    {
      header: "Status",
      accessorKey: "status",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const statusMap: any = {
          published: { icon: CheckCircle2, text: "Live", class: "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400" },
          pending: { icon: Clock, text: "Pending", class: "text-amber-700 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400" },
          flagged: { icon: AlertTriangle, text: "Flagged", class: "text-rose-700 bg-rose-50 dark:bg-rose-900/20 dark:text-rose-400" },
          cancelled: { icon: XCircle, text: "Cancelled", class: "text-gray-700 bg-gray-50 dark:bg-gray-800 dark:text-gray-400" },
          draft: { icon: Clock, text: "Draft", class: "text-gray-500 bg-gray-100 dark:bg-gray-800 dark:text-gray-400" }
        };
        const activeStatus = statusMap[row.status] || statusMap.draft;
        return (
          <Badge className={cn(
            "rounded-lg font-bold text-[10px] uppercase tracking-wider py-1 px-2 border-none flex items-center w-fit gap-1.5",
            activeStatus.class
          )}>
            <activeStatus.icon className="h-3 w-3" />
            {activeStatus.text}
          </Badge>
        );
      }
    },
    {
      header: "Live Date",
      accessorKey: "date",
    },
    {
        header: "Actions",
        accessorKey: "id",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        cell: (row: any) => (
            <div className="flex items-center gap-2">
                {row.status !== "published" && (
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-8 text-[10px] font-bold uppercase tracking-wider text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                        onClick={() => updateStatus(row.id, "published")}
                    >
                        Approve
                    </Button>
                )}
                {row.status !== "flagged" && (
                     <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-8 text-[10px] font-bold uppercase tracking-wider text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                        onClick={() => updateStatus(row.id, "flagged")}
                    >
                        Flag
                    </Button>
                )}
            </div>
        )
    }
  ];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-baseline justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Events Control Center</h1>
          <p className="text-gray-500 mt-1">Lifecycle management and moderation for all platform virtual experiences.</p>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        {loading ? (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#b00b31]" />
            </div>
        ) : (
            <DataTable 
                title="Events Catalog"
                description="Approve, flag, or modify event listings based on content guidelines."
                columns={columns}
                data={events}
                searchPlaceholder="Filter by title, organizer, or status..."
            />
        )}
      </div>
    </div>
  );
}
