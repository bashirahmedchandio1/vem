"use client";

import { 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  PieChart,
  BarChart,
  Activity,
  CreditCard
} from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import DataTable from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const payoutData = [
  {
    id: "PAY-9821",
    organizer: "TechFlow Inc.",
    amount: "$8,240.50",
    status: "completed",
    date: "Sep 20, 2024",
    method: "Stripe Connect"
  },
  {
    id: "PAY-9822",
    organizer: "ArtPulse",
    amount: "$5,120.00",
    status: "paid",
    date: "Sep 21, 2024",
    method: "Bank Transfer"
  },
  {
    id: "PAY-9823",
    organizer: "Future Labs",
    amount: "$1,890.00",
    status: "processing",
    date: "Sep 22, 2024",
    method: "Stripe Connect"
  },
  {
    id: "PAY-9824",
    organizer: "Wellness Co.",
    amount: "$950.00",
    status: "failed",
    date: "Sep 18, 2024",
    method: "Stripe Connect"
  }
];

export default function RevenuePage() {
  const stats = [
    {
      name: "Gross Volume",
      value: "$142,500",
      icon: CreditCard,
      change: "24%",
      changeType: "increase",
      description: "last 30 days"
    },
    {
      name: "Platform Net",
      value: "$14,250",
      icon: PieChart,
      change: "18.5%",
      changeType: "increase",
      description: "net commission"
    },
    {
      name: "Avg. Ticket",
      value: "$85.00",
      icon: Activity,
      change: "5%",
      changeType: "decrease",
      description: "per transaction"
    },
    {
      name: "Payouts Pending",
      value: "$12,400",
      icon: ArrowUpRight,
      change: "2",
      changeType: "neutral",
      description: "organizer accounts"
    }
  ];

  const columns = [
    {
      header: "Transfer ID",
      accessorKey: "id",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <span className="text-xs font-mono font-bold text-gray-500">{row.id}</span>
    },
    {
      header: "Organizer",
      accessorKey: "organizer",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <span className="text-sm font-bold text-gray-900 dark:text-white">{row.organizer}</span>
    },
    {
      header: "Amount",
      accessorKey: "amount",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => <span className="text-sm font-extrabold text-emerald-600">{row.amount}</span>
    },
    {
        header: "Method",
        accessorKey: "method",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cell: (row: any) => (
            <div className="flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-[#b00b31]" />
                <span className="text-xs font-medium text-gray-500">{row.method}</span>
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
            row.status === "completed" || row.status === "paid" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400" :
            row.status === "processing" ? "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400" :
            "bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400"
        )}>
          {row.status}
        </Badge>
      )
    },
    {
        header: "Settled",
        accessorKey: "date",
    }
  ];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Revenue Center</h1>
          <p className="text-gray-500 mt-1">Platform-wide financial monitoring and organizer payout lifecycle.</p>
        </div>
        <div className="bg-[#b00b31]/5 border border-[#b00b31]/10 px-4 py-2 rounded-2xl flex items-center gap-4">
            <div className="text-sm">
                <span className="text-gray-500 font-medium">Platform Fee: </span>
                <span className="text-[#b00b31] font-bold">10.0%</span>
            </div>
            <div className="h-4 w-px bg-gray-200 dark:bg-gray-800" />
            <div className="text-sm">
                <span className="text-gray-500 font-medium">Stripe Status: </span>
                <span className="text-emerald-500 font-bold">Optimal</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 shrink-0">
        {stats.map((stat) => (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <StatCard key={stat.name} {...stat as any} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 shrink-0">
        <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-[2rem] p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 p-8">
                <BarChart className="h-24 w-24 text-[#b00b31]/5 group-hover:text-[#b00b31]/10 transition-colors" />
            </div>
            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                   <h2 className="text-xl font-bold flex items-center gap-2">
                       <TrendingUp className="h-5 w-5 text-[#b00b31]" />
                       Revenue Velocity
                   </h2>
                   <p className="text-sm text-gray-500 mt-1">Daily platform commission accrual over the last 30 days.</p>
                </div>
                <div className="mt-12 flex items-end gap-1 h-32">
                    {[40, 60, 45, 80, 50, 90, 70, 100, 85, 120, 95, 110, 130, 115, 140, 125, 150, 135, 160].map((h, i) => (
                        <div key={i} className="flex-1 bg-[#b00b31]/10 hover:bg-[#b00b31] rounded-t-sm transition-all cursor-pointer group/bar relative" style={{ height: `${h}%` }}>
                            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                                day {i+1}: ${(h*12).toLocaleString()}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="space-y-6">
            <div className="bg-slate-900 dark:bg-black rounded-[2rem] p-8 text-white shadow-xl shadow-slate-900/20">
                <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                    <DollarSign className="h-5 w-5 text-[#b00b31]" />
                    Total Payouts
                </h3>
                <div className="space-y-1">
                    <p className="text-3xl font-black">$128,420.00</p>
                    <p className="text-xs text-gray-400 font-medium tracking-wide uppercase">Successfully disbursed to date</p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Weekly</p>
                        <p className="text-lg font-bold">+$12.4k</p>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Growth</p>
                        <p className="text-lg font-bold text-emerald-400">+5.2%</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <DataTable 
          title="Stripe Payout Monitoring"
          description="Track organizer disbursements and settlement statuses across Stripe Connect."
          columns={columns}
          data={payoutData}
          searchPlaceholder="Search payout ID or organizer..."
        />
      </div>
    </div>
  );
}
