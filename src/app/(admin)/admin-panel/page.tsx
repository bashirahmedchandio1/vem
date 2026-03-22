import { 
  Users, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  ShieldCheck,
  AlertCircle,
  MoreVertical,
  ArrowUpRight
} from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
  const stats = [
    {
      name: "Total Users",
      value: "1,280",
      icon: Users,
      change: "12%",
      changeType: "increase",
      description: "from last month",
    },
    {
      name: "Active Events",
      value: "42",
      icon: Calendar,
      change: "4",
      changeType: "increase",
      description: "currently live",
    },
    {
      name: "Total Revenue",
      value: "$24,500",
      icon: DollarSign,
      change: "18%",
      changeType: "increase",
      description: "vs previous month",
    },
    {
      name: "Platform Margin",
      value: "$2,450",
      icon: TrendingUp,
      change: "10%",
      changeType: "increase",
      description: "platform commission",
    },
  ];

  const pendingApprovals = [
    {
        id: "1",
        title: "Global Tech Summit 2024",
        organizer: "TechFlow Inc.",
        date: "Oct 24, 2024",
        category: "Technology",
        status: "pending"
    },
    {
        id: "2",
        title: "Wellness & Mindfulness Workshop",
        organizer: "Sarah Jenkins",
        date: "Nov 12, 2024",
        category: "Health",
        status: "pending"
    },
    {
        id: "3",
        title: "E-commerce Growth Hackathon",
        organizer: "Shopify Masters",
        date: "Dec 05, 2024",
        category: "Business",
        status: "flagged"
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Platform Command</h1>
          <p className="mt-1 text-gray-500">Holistic overview of the Virtual Event Management ecosystem.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 dark:border-gray-800">Export PDF</Button>
            <Button className="bg-[#b00b31] hover:bg-[#900a28] rounded-xl shadow-lg shadow-[#b00b31]/20">System Health</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <StatCard key={stat.name} {...stat as any} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Approvals Section */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-[#b00b31]" />
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Pending Approvals</h2>
                </div>
                <Button variant="ghost" size="sm" className="text-[#b00b31] hover:text-[#b00b31] hover:bg-[#b00b31]/5 font-semibold">View all</Button>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-800">
                {pendingApprovals.map(event => (
                    <div key={event.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-900/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className={cn(
                                "h-10 w-10 flex items-center justify-center rounded-xl",
                                event.status === "flagged" ? "bg-rose-50 text-rose-600 dark:bg-rose-900/20" : "bg-gray-50 text-gray-600 dark:bg-slate-900"
                            )}>
                                {event.status === "flagged" ? <AlertCircle className="h-5 w-5" /> : <Activity className="h-5 w-5" />}
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 dark:text-white">{event.title}</h3>
                                <p className="text-xs text-gray-500 font-medium">By {event.organizer} • {event.category}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Badge variant="outline" className="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 border-none font-bold text-[10px] uppercase tracking-wider">
                                {event.date}
                            </Badge>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="px-6 py-4 bg-gray-50/50 dark:bg-slate-900/50 border-t border-gray-200 dark:border-gray-800 text-center">
                <p className="text-xs text-gray-500">Showing 3 of 12 pending event registrations</p>
            </div>
        </div>

        {/* Quick Insights / CRM Widget */}
        <div className="bg-[#b00b31] rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-[#b00b31]/30">
            <div className="absolute -right-8 -top-8 h-48 w-48 bg-white/10 rounded-full blur-3xl" />
            <div className="relative z-10 space-y-6">
                <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold">CRM Insights</h2>
                    <p className="text-white/70 mt-2 text-sm">Lead generation is up 24% this week. VIP users are showing higher engagement in networking rooms.</p>
                </div>
                <div className="space-y-3 pt-4">
                    <div className="bg-white/10 rounded-xl p-3 flex items-center justify-between border border-white/10">
                        <span className="text-sm font-medium">New Registrations</span>
                        <span className="text-sm font-bold">+156</span>
                    </div>
                    <div className="bg-white/10 rounded-xl p-3 flex items-center justify-between border border-white/10">
                        <span className="text-sm font-medium">Waitlist Users</span>
                        <span className="text-sm font-bold">342</span>
                    </div>
                </div>
                <Button className="w-full bg-white text-[#b00b31] hover:bg-white/90 rounded-xl font-bold group">
                    Go to CRM 
                    <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
