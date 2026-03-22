"use client";

import { useState } from "react";

import Sidebar from "@/components/dashboard/Sidebar";
import TopNav from "@/components/dashboard/TopNav";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type DashboardShellProps = {
  children: React.ReactNode;
  role?: string;
};

const DashboardShell = ({ children, role }: DashboardShellProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <aside
        className={cn(
          "hidden md:fixed md:inset-y-0 md:left-0 md:z-40 md:flex md:flex-col",
          collapsed ? "md:w-16" : "md:w-60",
        )}
      >
        <Sidebar collapsed={collapsed} role={role} />
      </aside>

      <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
        <DialogContent className="left-0 top-0 h-full w-72 max-w-[85vw] -translate-x-0 -translate-y-0 rounded-none border-none p-0">
          <Sidebar onNavigate={() => setMobileOpen(false)} role={role} />
        </DialogContent>
      </Dialog>

      <div
        className={cn(
          "flex min-h-screen flex-col",
          collapsed ? "md:pl-16" : "md:pl-60",
        )}
      >
        <TopNav
          onOpenMobile={() => setMobileOpen(true)}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          collapsed={collapsed}
        />
        <main className="flex-1 px-4 pb-10 pt-6 sm:px-6">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardShell;
