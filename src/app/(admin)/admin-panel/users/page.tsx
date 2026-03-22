"use client";

import { useEffect, useState } from "react";
import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Loader2, ShieldCheck, User } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { format } from "date-fns";

export default function UsersPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchUsers() {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setUsers(data.map(profile => ({
          ...profile,
          name: profile.full_name || "Unknown",
          joinedAt: profile.created_at ? format(new Date(profile.created_at), "MMM d, yyyy") : "TBD",
          eventsCount: 0 // In a real app, this would be a related count
        })));
      }
      setLoading(false);
    }

    fetchUsers();
  }, [supabase]);

  const columns = [
    {
      header: "User",
      accessorKey: "name",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-slate-100 dark:bg-slate-900 border border-gray-100 dark:border-gray-800 flex items-center justify-center font-bold text-[#b00b31] overflow-hidden">
                {row.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.avatar_url} alt={row.name} className="h-full w-full object-cover" />
                ) : (
                  row.name[0]
                )}
            </div>
            <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-none mb-1">{row.name}</p>
                <div className="flex items-center gap-1">
                    <User className="h-3 w-3 text-gray-400" />
                    <span className="text-[10px] text-gray-500 font-medium truncate w-32">ID: {row.id.substring(0, 8)}...</span>
                </div>
            </div>
        </div>
      )
    },
    {
      header: "Role",
      accessorKey: "role",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <Badge className={cn(
            "rounded-lg font-bold text-[10px] uppercase tracking-wider py-0.5 border-none",
            row.role === "admin" ? "bg-purple-50 text-purple-700" :
            row.role === "organizer" ? "bg-amber-50 text-amber-700" : 
            "bg-blue-50 text-blue-700"
        )}>
          {row.role}
        </Badge>
      )
    },
    {
      header: "Status",
      accessorKey: "status",
      // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-2">
            <div className={cn(
                "h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
            )} />
            <span className={cn(
                "text-sm font-bold text-emerald-700 dark:text-emerald-400"
            )}>
                Active
            </span>
        </div>
      )
    },
    {
      header: "Joined",
      accessorKey: "joinedAt",
    },
    {
        header: "Verified",
        accessorKey: "id",
        // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any
        cell: (row: any) => (
            <div className="flex justify-center">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
            </div>
        )
    }
  ];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex items-baseline justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Users & Organizers</h1>
          <p className="text-gray-500 mt-1">Directory of all accounts registered on the platform.</p>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        {loading ? (
             <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#b00b31]" />
            </div>
        ) : (
            <DataTable 
                title="Account Directory"
                description="Manage attendee and organizer profiles, roles, and status."
                columns={columns}
                data={users}
                searchPlaceholder="Search by name, email, or role..."
            />
        )}
      </div>
    </div>
  );
}
