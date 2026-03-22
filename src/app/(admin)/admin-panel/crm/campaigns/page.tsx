"use client";

import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Mail, 
  Send, 
  Plus, 
  BarChart2,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";

const campaignData = [
  {
    id: "CAM-771",
    name: "Early Bird Reminder",
    type: "Reminder",
    status: "active",
    sent: "2,450",
    opened: "1,120",
    clicked: "450",
    date: "Sep 20, 2024"
  },
  {
    id: "CAM-775",
    name: "AI Workshop Follow-up",
    type: "Follow-up",
    status: "completed",
    sent: "840",
    opened: "610",
    clicked: "112",
    date: "Sep 18, 2024"
  },
  {
    id: "CAM-780",
    name: "Tech Summit Announcement",
    type: "Pre-event",
    status: "draft",
    sent: "0",
    opened: "0",
    clicked: "0",
    date: "Oct 24, 2024"
  },
  {
    id: "CAM-782",
    name: "Weekly Wellness Tips",
    type: "Newsletter",
    status: "active",
    sent: "5,600",
    opened: "2,100",
    clicked: "840",
    date: "Sep 22, 2024"
  }
];

export default function CampaignsPage() {
  const columns = [
    {
      header: "Campaign Name",
      accessorKey: "name",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#b00b31]/5 flex items-center justify-center">
                <Mail className="h-5 w-5 text-[#b00b31]" />
            </div>
            <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white leading-none mb-1">{row.name}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{row.type}</p>
            </div>
        </div>
      )
    },
    {
      header: "Status",
      accessorKey: "status",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <Badge className={cn(
            "rounded-lg font-bold text-[10px] uppercase tracking-wider py-1 px-2 border-none",
            row.status === "active" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" :
            row.status === "completed" ? "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400" :
            "bg-gray-100 text-gray-500 dark:bg-slate-900 dark:text-gray-400"
        )}>
          {row.status}
        </Badge>
      )
    },
    {
      header: "Performance",
      accessorKey: "sent",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-6">
            <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 dark:text-white">{row.sent}</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Sent</span>
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 dark:text-white">{row.opened}</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Opened</span>
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-bold text-gray-900 dark:text-white">{row.clicked}</span>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Clicked</span>
            </div>
        </div>
      )
    },
    {
        header: "Conversion",
        accessorKey: "opened",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        cell: (row: any) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const rate = row.sent > 0 ? Math.round(((row.clicked as any) / (row.sent as any)) * 100) : 0;
            return (
                <div className="flex items-baseline gap-1">
                    <span className="text-sm font-black text-[#b00b31]">{rate}%</span>
                    <span className="text-[10px] text-gray-400 font-bold font-mono">CTR</span>
                </div>
            );
        }
    },
    {
        header: "Scheduled",
        accessorKey: "date",
    }
  ];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Campaign Operations</h1>
          <p className="text-gray-500 mt-1">Lifecycle marketing automation and behavioral email flows.</p>
        </div>
        <div className="flex items-center gap-3">
             <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800">
                <BarChart2 className="h-4 w-4 mr-2" />
                Global Analytics
             </Button>
             <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20 px-6">
                <Plus className="h-4 w-4 mr-2" />
                New Campaign
             </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 shrink-0">
        <div className="lg:col-span-2 bg-slate-900 dark:bg-black rounded-[2rem] p-8 text-white flex items-center justify-between overflow-hidden relative shadow-xl shadow-slate-900/40">
            <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#b00b31]/20 to-transparent pointer-events-none" />
            <div className="relative z-10 space-y-4 max-w-lg">
                <div className="h-12 w-12 rounded-2xl bg-[#b00b31]/20 flex items-center justify-center mb-6">
                    <Send className="h-6 w-6 text-[#b00b31]" />
                </div>
                <h2 className="text-2xl font-bold">Marketing Automation</h2>
                <p className="text-gray-400 text-sm">Target users based on behavior, event interest, and ticket status. Our high-delivery server cluster ensures 99.9% inbox placement.</p>
                <div className="flex items-center gap-6 pt-4">
                    <div className="flex flex-col">
                        <span className="text-xl font-black">42.5k</span>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Emails Sent</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black text-emerald-400">98.2%</span>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Delivery Rate</span>
                    </div>
                </div>
            </div>
            <div className="hidden md:block relative z-10 pr-8">
                 <div className="h-32 w-32 border-8 border-[#b00b31]/10 rounded-full flex items-center justify-center p-4">
                     <div className="h-full w-full border-4 border-[#b00b31] border-t-transparent rounded-full animate-spin flex items-center justify-center">
                         <Mail className="h-6 w-6 text-white" />
                     </div>
                 </div>
            </div>
        </div>

        <div className="bg-white dark:bg-slate-950 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#b00b31]" />
                    Mailing Config
                </h3>
                <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-gray-800">
                        <span className="text-xs font-bold text-gray-600">Double Opt-in</span>
                        <Badge className="bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 border-none rounded-lg text-[9px] font-bold">ACTIVE</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-gray-800">
                        <span className="text-xs font-bold text-gray-600">Spam Guard</span>
                        <Badge className="bg-gray-100 text-gray-500 border-none rounded-lg text-[9px] font-bold">LEVEL 4</Badge>
                    </div>
                </div>
            </div>
            <Button variant="ghost" className="mt-6 text-[#b00b31] font-bold hover:bg-[#b00b31]/5 rounded-xl">Advanced SMTP Settings</Button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          title="Campaign Repository"
          description="Design, track, and optimize email campaigns across your entire lead database."
          columns={columns}
          data={campaignData}
          searchPlaceholder="Search campaigns by name or type..."
        />
      </div>
    </div>
  );
}
