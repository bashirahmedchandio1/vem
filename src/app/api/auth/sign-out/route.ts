import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { type ApiResult } from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function POST() {
  const supabase = await createClient(cookies());
  const { error } = await supabase.auth.signOut();

  if (error) {
    return NextResponse.json<ApiResult<never>>(
      { error: error.message || "Unable to sign out." },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResult<{ redirectTo: string }>>({
    data: { redirectTo: "/" },
  });
}
