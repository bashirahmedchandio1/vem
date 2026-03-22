import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

import { defaultAuthRole, elevatedRoles, type AuthRole } from "@/lib/auth-roles";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  process.env.SUPABASE_ANON_KEY;

const getRoleFromUser = async (
  supabase: ReturnType<typeof createServerClient>,
  user: {
    id: string;
    user_metadata?: Record<string, unknown> | null;
  } | null,
) => {
  if (!user) {
    return defaultAuthRole;
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (
    profile?.role &&
    typeof profile.role === "string" &&
    elevatedRoles.concat(defaultAuthRole).includes(profile.role as AuthRole)
  ) {
    return profile.role as AuthRole;
  }

  const metadataRole = user.user_metadata?.role;
  if (
    typeof metadataRole === "string" &&
    elevatedRoles.concat(defaultAuthRole).includes(metadataRole as AuthRole)
  ) {
    return metadataRole as AuthRole;
  }

  return defaultAuthRole;
};

export const updateSession = async (request: NextRequest) => {
  let supabaseResponse = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const pathname = request.nextUrl.pathname;
  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isAdminPanelRoute = pathname.startsWith("/admin-panel");
  const isGuestOnlyRoute =
    pathname === "/sign-in" ||
    pathname === "/sign-up" ||
    pathname === "/forgot-password";

    if ((isDashboardRoute || isAdminPanelRoute) && !user) {
      const url = request.nextUrl.clone();
      url.pathname = "/sign-in";
      url.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
      return NextResponse.redirect(url);
    }

    if (user) {
      const role = await getRoleFromUser(supabase, user);

      // Attendees are allowed to access /dashboard, previously they were redirected to /
      if (isDashboardRoute && role === "attendee") {
        // Allow access to attendee dashboard
      } else if (isDashboardRoute && !elevatedRoles.includes(role)) {
        const url = request.nextUrl.clone();
        url.pathname = "/";
        url.search = "";
        return NextResponse.redirect(url);
      }

      if (isAdminPanelRoute && role !== "admin") {
        const url = request.nextUrl.clone();
        url.pathname = "/";
        url.search = "";
        return NextResponse.redirect(url);
      }

      if (isGuestOnlyRoute) {
        const url = request.nextUrl.clone();
        url.pathname = role === "admin" ? "/admin-panel" : role === "organizer" ? "/dashboard" : "/";
        url.search = "";
        return NextResponse.redirect(url);
      }
    }

  if (pathname === "/reset-password" && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/forgot-password";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
};
