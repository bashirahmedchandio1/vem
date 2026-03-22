import { cookies } from "next/headers";

import { createClient } from "@/utils/supabase/server";
import { defaultAuthRole, type AuthRole } from "@/lib/auth-roles";

export type ServerAuthUser = {
  id: string;
  email?: string | null;
  name?: string | null;
  role?: AuthRole | null;
  avatarUrl?: string | null;
};

export const getServerUser = async () => {
  const supabase = await createClient(cookies());
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, role: defaultAuthRole, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  const role =
    (profile?.role as AuthRole | null) ||
    (user.user_metadata?.role as AuthRole | null) ||
    defaultAuthRole;

  const name =
    profile?.full_name ||
    (user.user_metadata?.full_name as string | undefined) ||
    user.email ||
    null;

  const normalizedUser: ServerAuthUser = {
    id: user.id,
    email: user.email,
    name,
    role,
    avatarUrl:
      profile?.avatar_url ||
      (user.user_metadata?.avatar_url as string | undefined) ||
      null,
  };

  return { user: normalizedUser, role, profile };
};
