"use client";

import type { ElementType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  PlusCircle,
  Mic2,
  Users,
  BarChart3,
  Megaphone,
  CreditCard,
  Settings,
  User,
  LogOut,
} from "lucide-react";

import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: ElementType;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const sections: NavSection[] = [
  {
    title: "Primary",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Events", href: "/dashboard/events", icon: CalendarDays },
      { label: "Create Event", href: "/dashboard/events/new", icon: PlusCircle },
      { label: "Speakers", href: "/dashboard/speakers", icon: Mic2 },
      { label: "Attendees", href: "/dashboard/attendees", icon: Users },
      { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
    ],
  },
  {
    title: "System",
    items: [
      { label: "Announcements", href: "/dashboard/announcements", icon: Megaphone },
      { label: "Billing", href: "/dashboard/billing", icon: CreditCard },
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ],
  },
  {
    title: "Account",
    items: [
      { label: "Profile", href: "/dashboard/profile", icon: User },
      { label: "Logout", href: "/logout", icon: LogOut },
    ],
  },
];

type SidebarProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
};

const Sidebar = ({ collapsed = false, onNavigate }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "flex h-full flex-col border-r border-gray-200 bg-white",
        collapsed ? "items-center px-2 py-6" : "px-4 py-6",
      )}
    >
      <div
        className={cn(
          "mb-6 flex items-center gap-3 px-2",
          collapsed && "flex-col",
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31] font-semibold">
          VE
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Virtual Event
            </p>
            <p className="text-xs text-gray-500">Admin Console</p>
          </div>
        )}
      </div>

      <div className="flex-1 space-y-6">
        {sections.map((section) => (
          <div key={section.title} className="space-y-2">
            {!collapsed && (
              <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                {section.title}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-[#b00b31]/10 hover:text-[#b00b31]",
                      isActive &&
                        "border-l-2 border-[#b00b31] bg-[#b00b31]/10 text-[#b00b31]",
                      collapsed && "justify-center px-2",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!collapsed && (
        <div className="mt-6 rounded-xl bg-[#b00b31]/10 p-4 text-xs text-gray-700">
          <p className="font-semibold text-[#b00b31]">Tip of the day</p>
          <p className="mt-1 text-gray-600">
            Use AI schedule optimization to avoid session conflicts.
          </p>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
