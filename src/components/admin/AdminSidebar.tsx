"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  Users, 
  Settings, 
  ShieldCheck, 
  CreditCard, 
  Calendar, 
  MessageSquare, 
  Layers, 
  UserPlus,
  Mail,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Dashboard", href: "/admin-panel", icon: BarChart3 },
  { name: "Users & Organizers", href: "/admin-panel/users", icon: Users },
  { name: "Events Control", href: "/admin-panel/events", icon: Calendar },
  { name: "Revenue & Payouts", href: "/admin-panel/revenue", icon: CreditCard },
  { 
    name: "Moderation", 
    href: "/admin-panel/moderation", 
    icon: ShieldCheck 
  },
];

const crmNavigation = [
  { name: "Contacts", href: "/admin-panel/crm/contacts", icon: UserPlus },
  { name: "Lead Tracking", href: "/admin-panel/crm/leads", icon: Zap },
  { name: "Engagement", href: "/admin-panel/crm/engagement", icon: MessageSquare },
  { name: "Email Campaigns", href: "/admin-panel/crm/campaigns", icon: Mail },
];

const settingsNavigation = [
  { name: "Platform Settings", href: "/admin-panel/settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const renderLinks = (links: typeof navigation) => (
    <div className="space-y-1">
      {links.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center px-3 py-2 text-sm font-medium rounded-xl transition-all",
              isActive 
                ? "bg-[#b00b31] text-white shadow-lg shadow-[#b00b31]/20" 
                : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white"
            )}
          >
            <item.icon className={cn(
              "mr-3 h-5 w-5 shrink-0 transition-colors",
              isActive ? "text-white" : "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"
            )} />
            {item.name}
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 min-h-screen">
      <div className="flex flex-col flex-1 h-0 overflow-y-auto pt-5 pb-4">
        <div className="flex items-center shrink-0 px-6 mb-8">
          <div className="h-8 w-8 rounded-lg bg-[#b00b31] flex items-center justify-center mr-3">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
            Admin Pro
          </span>
        </div>

        <nav className="flex-1 px-3 space-y-8">
          <div>
            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Platform
            </p>
            {renderLinks(navigation)}
          </div>

          <div>
            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Built-in CRM
            </p>
            {renderLinks(crmNavigation)}
          </div>

          <div>
            <p className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              System
            </p>
            {renderLinks(settingsNavigation)}
          </div>
        </nav>
      </div>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3 px-2 py-2">
            <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="Admin" />
            </div>
            <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">Platform Admin</p>
                <p className="text-xs text-gray-500 truncate lowercase">admin@virtualevent.com</p>
            </div>
        </div>
      </div>
    </div>
  );
}
