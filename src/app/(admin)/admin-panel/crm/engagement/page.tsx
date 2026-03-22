"use client";

import { 
  Activity, 
  MessageSquare, 
  Users, 
  Video, 
  TrendingUp,
  Clock,
  Zap,
  MousePointer2
} from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const engagementData = [
  {
    id: "ENG-201",
    user: "Alex Thompson",
    event: "Global Tech Summit",
    type: "Session Attend",
    duration: "45 min",
    activityScore: 88,
    timestamp: "10m ago"
  },
  {
    id: "ENG-204",
    user: "Sarah Jenkins",
    event: "AI Workshop",
    type: "Networking Chat",
    duration: "12 min",
    activityScore: 94,
    timestamp: "1h ago"
  },
  {
    id: "ENG-208",
    user: "Michael Chen",
    event: "Global Tech Summit",
    type: "Q&A Question",
    duration: "N/A",
    activityScore: 72,
    timestamp: "3h ago"
  },
  {
    id: "ENG-210",
    user: "Emily Rodriguez",
    event: "UX Design Fest",
    type: "Poll Vote",
    duration: "N/A",
    activityScore: 65,
    timestamp: "1d ago"
  }
];

export default function EngagementPage() {
  const stats = [
    {
      name: "Avg. Duration",
      value: "142 min",
      icon: Clock,
      change: "12%",
      changeType: "increase",
      description: "per session"
    },
    {
      name: "Networking Peers",
      value: "8.4",
      icon: Users,
      change: "2.1",
      changeType: "increase",
      description: "avg connections"
    },
    {
      name: "Chat Volatility",
      value: "High",
      icon: MessageSquare,
      change: "24%",
      changeType: "increase",
      description: "messages/sec"
    },
    {
      name: "Active Rooms",
      value: "15",
      icon: Video,
      change: "2",
      changeType: "neutral",
      description: "concurrently"
    }
  ];

  const columns = [
    {
      header: "User",
      accessorKey: "user",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center font-bold text-[#b00b31]">
                {row.user[0]}
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{row.user}</span>
        </div>
      )
    },
    {
      header: "Event Module",
      accessorKey: "event",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <span className="text-sm font-medium text-gray-500 font-mono tracking-tight">{row.event}</span>
    },
    {
      header: "Activity Type",
      accessorKey: "type",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
        <Badge variant="outline" className="rounded-lg border-gray-200 dark:border-gray-800 text-[10px] font-bold text-gray-600">
            {row.type}
        </Badge>
      )
    },
    {
        header: "Intensity",
        accessorKey: "activityScore",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        cell: (row: any) => (
            <div className="flex items-center gap-2">
                <div className="w-12 bg-gray-100 dark:bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className={cn(
                        "h-full",
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        (row.activityScore as any) > 80 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : (row.activityScore as any) > 60 ? "bg-amber-500" : "bg-rose-500"
                    )} style={{ width: `${row.activityScore}%` }} />
                </div>
                <span className="text-xs font-bold text-gray-900 dark:text-white">{row.activityScore}</span>
            </div>
        )
    },
    {
        header: "Duration",
        accessorKey: "duration",
    },
    {
        header: "Occurred",
        accessorKey: "timestamp",
    }
  ];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Behavioral Intelligence</h1>
          <p className="text-gray-500 mt-1">Real-time engagement telemetry across sessions, networking chambers, and chats.</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-10 w-10 rounded-full border-4 border-white dark:border-slate-900 bg-slate-200 overflow-hidden ring-2 ring-emerald-500/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="user" />
                    </div>
                ))}
                <div className="h-10 w-10 rounded-full border-4 border-white dark:border-slate-900 bg-[#b00b31] text-white flex items-center justify-center text-xs font-bold ring-2 ring-emerald-500/20">
                    +1.2k
                </div>
            </div>
            <p className="text-sm font-bold text-emerald-500 animate-pulse ml-2 flex items-center gap-1.5">
                <Zap className="h-4 w-4 fill-emerald-500" />
                Live Now
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        {stats.map((stat) => (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <StatCard key={stat.name} {...stat as any} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 shrink-0">
        <div className="bg-white dark:bg-slate-950 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group">
            <div className="absolute left-0 top-0 h-full w-2 bg-[#b00b31]" />
            <div className="flex items-start justify-between">
                <div className="space-y-4">
                    <div className="h-10 w-10 rounded-xl bg-[#b00b31]/5 flex items-center justify-center">
                        <MousePointer2 className="h-5 w-5 text-[#b00b31]" />
                    </div>
                    <h3 className="text-xl font-bold">Heatmap Activation</h3>
                    <p className="text-sm text-gray-500">Most clicked areas on the event participation interface per session.</p>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-black text-gray-900 dark:text-white">Main Stage</p>
                    <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Active Focus</p>
                </div>
            </div>
            <div className="mt-12 grid grid-cols-5 gap-2 h-24">
                {[10, 30, 60, 90, 100, 80, 50, 40, 70, 95, 85, 45, 65, 55, 35, 25, 15, 75, 88].map((h, i) => (
                    <div key={i} className={cn(
                        "rounded-xl transition-all duration-500",
                        h > 80 ? "bg-[#b00b31]" : h > 50 ? "bg-[#b00b31]/60" : "bg-[#b00b31]/20"
                    )} style={{ height: `${h}%` }} />
                ))}
            </div>
        </div>

        <div className="lg:col-span-2 bg-slate-900 dark:bg-black rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-[#b00b31]/5">
            <div className="absolute right-0 bottom-0 p-12 opacity-10">
                <Activity className="h-48 w-48 text-[#b00b31]" />
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                   <h2 className="text-xl font-bold flex items-center gap-2">
                       <TrendingUp className="h-5 w-5 text-[#b00b31]" />
                       Real-time Pulse
                   </h2>
                   <p className="text-sm text-gray-400 mt-1">Platform-wide participation intensity indexed every 10 seconds.</p>
                </div>
                <div className="flex items-center gap-12 mt-12 pb-4">
                    <div className="space-y-1">
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Interaction Rate</p>
                        <p className="text-4xl font-black">2.4<span className="text-[#b00b31]">/s</span></p>
                    </div>
                    <div className="h-12 w-px bg-white/10" />
                    <div className="space-y-1">
                        <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Retention</p>
                        <p className="text-4xl font-black">94<span className="text-[#b00b31]">%</span></p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          title="Telemetry Log"
          description="Granular tracking of user activities across all interactive platform modules."
          columns={columns}
          data={engagementData}
          searchPlaceholder="Filter by user, event, or activity..."
        />
      </div>
    </div>
  );
}
