import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  name: string;
  value: string;
  icon: LucideIcon;
  change: string;
  changeType: "increase" | "decrease" | "neutral";
  description: string;
}

export default function StatCard({
  name,
  value,
  icon: Icon,
  change,
  changeType,
  description,
}: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 p-6 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 truncate">{name}</p>
          <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
        <div className={cn(
          "p-3 rounded-xl bg-gray-50 dark:bg-slate-900",
          "group-hover:bg-[#b00b31]/10 transition-colors"
        )}>
          <Icon className="h-6 w-6 text-gray-400 group-hover:text-[#b00b31]" />
        </div>
      </div>
      <div className="mt-4 flex items-center">
        <span className={cn(
          "text-xs font-bold px-2 py-0.5 rounded-full mr-2",
          changeType === "increase" ? "text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/30" : 
          changeType === "decrease" ? "text-rose-700 bg-rose-50 dark:text-rose-400 dark:bg-rose-950/30" : 
          "text-gray-700 bg-gray-50 dark:text-gray-400 dark:bg-gray-800"
        )}>
          {changeType === "increase" ? "+" : ""}{change}
        </span>
        <span className="text-xs text-gray-500 font-medium">{description}</span>
      </div>
    </div>
  );
}
