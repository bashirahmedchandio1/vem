"use client";

import { 
  ShieldAlert, 
  Flag, 
  UserX, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Eye,
  Trash2
} from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const reportData = [
  {
    id: "REP-102",
    type: "Inappropriate Content",
    target: "AI Hackathon Chat",
    reporter: "John Doe",
    status: "pending",
    date: "Sep 20, 2024",
    severity: "medium"
  },
  {
    id: "REP-105",
    type: "Harassment",
    target: "User: @troll123",
    reporter: "Sarah Smith",
    status: "resolved",
    date: "Sep 19, 2024",
    severity: "high"
  },
  {
    id: "REP-108",
    type: "Spam",
    target: "Crypto Summit",
    reporter: "System Bot",
    status: "flagged",
    date: "Sep 21, 2024",
    severity: "low"
  },
  {
    id: "REP-110",
    type: "Copyright Violation",
    target: "Design Workshop",
    reporter: "Adobe Legal",
    status: "pending",
    date: "Sep 22, 2024",
    severity: "high"
  }
];

export default function ModerationPage() {
  const stats = [
    {
      name: "Pending Reports",
      value: "14",
      icon: Flag,
      change: "3",
      changeType: "increase",
      description: "last 24 hours"
    },
    {
      name: "Resolved Today",
      value: "28",
      icon: CheckCircle,
      change: "12%",
      changeType: "increase",
      description: "moderation efficiency"
    },
    {
      name: "Flagged Content",
      value: "156",
      icon: ShieldAlert,
      change: "5",
      changeType: "decrease",
      description: "total items"
    },
    {
      name: "Auto-Blocked",
      value: "1,240",
      icon: XCircle,
      change: "85",
      changeType: "increase",
      description: "system filters"
    }
  ];

  const columns = [
    {
      header: "Report ID",
      accessorKey: "id",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <span className="text-xs font-mono font-bold text-gray-400">{row.id}</span>
    },
    {
      header: "Type",
      accessorKey: "type",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-2">
            <AlertCircle className={cn(
                "h-4 w-4",
                row.severity === "high" ? "text-rose-500" : row.severity === "medium" ? "text-amber-500" : "text-blue-500"
            )} />
            <span className="text-sm font-bold text-gray-900 dark:text-white">{row.type}</span>
        </div>
      )
    },
    {
      header: "Target Entity",
      accessorKey: "target",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
          <div className="flex items-center gap-2">
              <Badge variant="outline" className="rounded-lg h-6 border-gray-200 dark:border-gray-800 text-[10px] uppercase font-bold text-gray-500">
                  {row.target}
              </Badge>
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
            row.status === "resolved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" :
            row.status === "pending" ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400" :
            "bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400"
        )}>
          {row.status}
        </Badge>
      )
    },
    {
        header: "Reported By",
        accessorKey: "reporter",
    },
    {
        header: "Timestamp",
        accessorKey: "date",
    }
  ];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Safety & Moderation</h1>
          <p className="text-gray-500 mt-1">Platform-wide content surveillance, user reporting, and compliance management.</p>
        </div>
        <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800">
                <Eye className="h-4 w-4 mr-2" />
                Audit Logs
            </Button>
            <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20">
                <Trash2 className="h-4 w-4 mr-2" />
                Clear System Cache
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 shrink-0">
        {stats.map((stat) => (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <StatCard key={stat.name} {...stat as any} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 shrink-0">
        <div className="bg-white dark:bg-slate-950 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
                <div className="h-10 w-10 rounded-xl bg-[#b00b31]/10 flex items-center justify-center">
                    <ShieldAlert className="h-5 w-5 text-[#b00b31]" />
                </div>
                <h3 className="text-xl font-bold">Auto-Moderation Sensitivity</h3>
                <p className="text-sm text-gray-500">Adjust the machine learning threshold for automatic content flagging in live event chats and forums.</p>
            </div>
            <div className="mt-8 space-y-6">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Harassment Filter</span>
                    <span className="text-sm font-black text-[#b00b31]">High (85%)</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#b00b31] h-full transition-all" style={{ width: "85%" }} />
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300">Spam Detection</span>
                    <span className="text-sm font-black text-[#b00b31]">Aggressive (92%)</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#b00b31] h-full transition-all" style={{ width: "92%" }} />
                </div>
            </div>
        </div>

        <div className="bg-slate-900 dark:bg-black rounded-[2rem] p-8 text-white flex flex-col justify-between">
            <div className="space-y-4">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <UserX className="h-5 w-5 text-[#b00b31]" />
                </div>
                <h3 className="text-xl font-bold">Recent Account Bans</h3>
                <p className="text-sm text-gray-400">Chronological list of accounts suspended for repeat violations of platform terms of service.</p>
            </div>
            <div className="mt-8 space-y-3">
                {[
                    { name: "@bad_actor_9", reason: "Phishing", date: "2m ago" },
                    { name: "@bot_master", reason: "Spam Injection", date: "15m ago" },
                    { name: "@hacker_pro", reason: "Unauthorized Access", date: "1h ago" }
                ].map((user, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                        <div>
                            <p className="text-sm font-bold">{user.name}</p>
                            <p className="text-[10px] text-rose-400 font-bold uppercase tracking-wider">{user.reason}</p>
                        </div>
                        <span className="text-xs text-gray-500">{user.date}</span>
                    </div>
                ))}
            </div>
            <Button className="mt-6 w-full bg-white text-[#b00b31] hover:bg-white/90 rounded-xl font-bold">View Enforcement History</Button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          title="Content Violation Reports"
          description="Investigate and resolve user-submitted reports across all virtual event modules."
          columns={columns}
          data={reportData}
          searchPlaceholder="Filter by report ID or type..."
        />
      </div>
    </div>
  );
}
