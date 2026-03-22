"use client";

import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Users, 
  Clock, 
  TrendingUp, 
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";

const leadData = [
  {
    id: "LEA-440",
    name: "John Carter",
    event: "Global Tech Summit",
    source: "LinkedIn Ad",
    status: "waitlist",
    date: "Sep 20, 2024",
    prospectScore: 85
  },
  {
    id: "LEA-442",
    name: "Samantha Reed",
    event: "AI Workshop",
    source: "Direct Email",
    status: "registered",
    date: "Sep 21, 2024",
    prospectScore: 92
  },
  {
    id: "LEA-445",
    name: "Robert Fox",
    event: "Global Tech Summit",
    source: "Referral",
    status: "waitlist",
    date: "Sep 19, 2024",
    prospectScore: 65
  },
  {
    id: "LEA-448",
    name: "Linda Page",
    event: "E-commerce Expo",
    source: "Organic Search",
    status: "interested",
    date: "Sep 22, 2024",
    prospectScore: 78
  }
];

export default function LeadsPage() {
  const stats = [
    {
      label: "Total Unique Leads",
      value: "12,450",
      icon: Users,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/30"
    },
    {
      label: "Waitlist Total",
      value: "842",
      icon: Clock,
      color: "text-amber-600 bg-amber-50 dark:bg-amber-950/30"
    },
    {
      label: "Conversion Rate",
      value: "14.2%",
      icon: TrendingUp,
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30"
    },
    {
      label: "Target Goals",
      value: "85%",
      icon: Target,
      color: "text-[#b00b31] bg-[#b00b31]/5"
    }
  ];

  const columns = [
    {
      header: "Lead Name",
      accessorKey: "name",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gray-100 dark:bg-slate-900 flex items-center justify-center font-bold text-gray-400">
                {row.name[0]}
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{row.name}</span>
        </div>
      )
    },
    {
      header: "Target Event",
      accessorKey: "event",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <span className="text-sm font-medium text-gray-500 truncate max-w-[150px] inline-block">{row.event}</span>
    },
    {
      header: "Source",
      accessorKey: "source",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <Badge variant="outline" className="rounded-lg border-gray-200 dark:border-gray-800 text-[10px] text-gray-600 font-bold">{row.source}</Badge>
    },
    {
      header: "Status",
      accessorKey: "status",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <Badge className={cn(
            "rounded-lg font-bold text-[10px] uppercase tracking-wider py-1 px-2 border-none",
            row.status === "registered" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" :
            row.status === "waitlist" ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400" :
            "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400"
        )}>
          {row.status}
        </Badge>
      )
    },
    {
        header: "Score",
        accessorKey: "prospectScore",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
            <div className="flex items-center gap-2">
                <div className="w-12 bg-gray-100 dark:bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className={cn(
                        "h-full",
                        row.prospectScore > 80 ? "bg-emerald-500" : row.prospectScore > 60 ? "bg-amber-500" : "bg-rose-500"
                    )} style={{ width: `${row.prospectScore}%` }} />
                </div>
                <span className="text-xs font-bold text-gray-900 dark:text-white">{row.prospectScore}%</span>
            </div>
        )
    },
    {
        header: "Captured",
        accessorKey: "date",
    }
  ];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Lead Acquisitions</h1>
          <p className="text-gray-500 mt-1">Lifecycle tracking and conversion pipeline for potential event attendees.</p>
        </div>
        <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20 px-8">Configure Pipeline</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
         {stats.map((stat, i) => (
             <div key={i} className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm flex items-center gap-4">
                 <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center shrink-0", stat.color)}>
                     <stat.icon className="h-6 w-6" />
                 </div>
                 <div>
                     <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
                     <p className="text-2xl font-black text-gray-900 dark:text-white">{stat.value}</p>
                 </div>
             </div>
         ))}
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          title="Lead Pipeline"
          description="Register, waitlist, and filter incoming prospects based on interest scores and sources."
          columns={columns}
          data={leadData}
          searchPlaceholder="Search leads by name or event..."
        />
      </div>
    </div>
  );
}
