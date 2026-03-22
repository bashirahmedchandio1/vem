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
  Ticket,
} from "lucide-react";

import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: ElementType;
  roles?: string[];
};

type NavSection = {
  title: string;
  items: NavItem[];
};

type SidebarProps = {
  collapsed?: boolean;
  onNavigate?: () => void;
  role?: string;
};

const Sidebar = ({ collapsed = false, onNavigate, role = "attendee" }: SidebarProps) => {
  const pathname = usePathname();

  const sections: NavSection[] = [
    {
      title: "Primary",
      items: [
        { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { 
          label: "My Tickets", 
          href: "/tickets", 
          icon: Ticket,
          roles: ["attendee"] 
        },
        { 
          label: "Events", 
          href: "/dashboard/events", 
          icon: CalendarDays,
          roles: ["organizer", "admin"] 
        },
        { 
          label: "Create Event", 
          href: "/dashboard/events/new", 
          icon: PlusCircle,
          roles: ["organizer", "admin"] 
        },
        { 
          label: "Speakers", 
          href: "/dashboard/speakers", 
          icon: Mic2,
          roles: ["organizer", "admin"] 
        },
        { 
          label: "Attendees", 
          href: "/dashboard/attendees", 
          icon: Users,
          roles: ["organizer", "admin"] 
        },
        { 
          label: "Analytics", 
          href: "/dashboard/analytics", 
          icon: BarChart3,
          roles: ["organizer", "admin"] 
        },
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
        { label: "Profile", href: "/profile", icon: User },
        { label: "Logout", href: "/logout", icon: LogOut },
      ],
    },
  ];

  const filteredSections = sections.map(section => ({
    ...section,
    items: section.items.filter(item => !item.roles || item.roles.includes(role))
  })).filter(section => section.items.length > 0);

  return (
    <div
      className={cn(
        "flex h-full flex-col border-r border-gray-200 bg-white dark:bg-slate-950 dark:border-gray-800",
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
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Virtual Event
            </p>
            <p className="text-xs text-gray-500 font-medium tracking-tight">
              {role === "admin" ? "Admin Console" : role === "organizer" ? "Organizer Portal" : "Attendee Hub"}
            </p>
          </div>
        )}
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto custom-scrollbar">
        {filteredSections.map((section) => (
          <div key={section.title} className="space-y-2">
            {!collapsed && (
              <p className="px-3 text-xs font-bold uppercase tracking-widest text-gray-400">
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
                      "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 transition hover:bg-[#b00b31]/10 hover:text-[#b00b31]",
                      isActive &&
                        "bg-[#b00b31]/10 text-[#b00b31] font-bold shadow-sm",
                      collapsed && "justify-center px-2",
                    )}
                  >
                    <Icon className={cn("h-4 w-4", isActive ? "text-[#b00b31]" : "text-gray-500 group-hover:text-[#b00b31]")} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!collapsed && (
        <div className="mt-6 rounded-2xl bg-[#b00b31]/5 p-4 text-xs text-gray-700 dark:bg-slate-900 dark:text-gray-400 border border-[#b00b31]/10">
          <p className="font-bold text-[#b00b31] uppercase tracking-wider text-[10px]">Tip of the day</p>
          <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
            Invite colleagues to join your network and share insights from the event.
          </p>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
