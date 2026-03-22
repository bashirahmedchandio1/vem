"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Menu, PanelLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CreateEventDialog from "@/components/dashboard/CreateEventDialog";
import { authClient } from "@/lib/auth-client";

type TopNavProps = {
  onOpenMobile: () => void;
  onToggleCollapse: () => void;
  collapsed: boolean;
};

type SessionType = {
  user?: {
    name?: string;
    email?: string;
    image?: string;
  };
};

const TopNav = ({ onOpenMobile, onToggleCollapse, collapsed }: TopNavProps) => {
  const router = useRouter();
  const [session, setSession] = useState<SessionType | null>(null);

  useEffect(() => {
    let active = true;

    const fetchSession = async () => {
      try {
        const { data, error } = await authClient.getSession();
        if (!active) return;
        if (error) {
          console.error("Failed to fetch session:", error);
          return;
        }
        const supaUser = data.session?.user;
        setSession(
          supaUser
            ? {
                user: {
                  name:
                    (supaUser.user_metadata?.full_name as string | undefined) ||
                    supaUser.email ||
                    undefined,
                  email: supaUser.email || undefined,
                  image: (supaUser.user_metadata?.avatar_url as string | undefined) || undefined,
                },
              }
            : null,
        );
      } catch (error) {
        console.error("Failed to fetch session:", error);
      }
    };

    fetchSession();
    const { data: listener } = authClient.onAuthStateChange(() => {
      fetchSession();
    });

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const userLabel = session?.user?.name || session?.user?.email || "Account";
  const userImage = session?.user?.image;

  const userInitials = session?.user?.name
    ? session.user.name
        .split(" ")
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : session?.user?.email?.[0]?.toUpperCase() ?? "A";

  const handleLogout = async () => {
    const result = await authClient.signOut();
    if (result.error) {
      console.error("Unable to sign out:", result.error);
      return;
    }
    router.push("/");
    router.refresh();
  };

  return (
    <div className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant="outline"
            className="md:hidden"
            onClick={onOpenMobile}
          >
            <Menu />
          </Button>
          <Button
            size="icon"
            variant="outline"
            className="hidden md:inline-flex lg:hidden"
            onClick={onToggleCollapse}
          >
            <PanelLeft className={collapsed ? "rotate-180" : ""} />
          </Button>
          <div className="relative hidden w-72 md:block">
            <Input placeholder="Search events, speakers, attendees..." />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <CreateEventDialog triggerLabel="Quick Create" />
          </div>
          <Button size="icon" variant="outline" className="relative">
            <Bell />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#b00b31]" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-2 py-1.5 text-sm font-medium text-gray-700 transition hover:border-[#b00b31]/60">
                <Avatar className="h-8 w-8">
                  {userImage ? (
                    <AvatarImage src={userImage} alt={userLabel} />
                  ) : null}
                  <AvatarFallback>{userInitials}</AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline">{userLabel}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/profile">Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/billing">Billing</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="px-4 pb-4 md:hidden">
        <Input placeholder="Search events, speakers, attendees..." />
      </div>
    </div>
  );
};

export default TopNav;
