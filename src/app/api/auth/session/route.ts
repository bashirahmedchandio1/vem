import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { getSessionUser, type ApiResult } from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function GET() {
  const supabase = await createClient(cookies());
  const user = await getSessionUser(supabase);

  return NextResponse.json<ApiResult<{ user: typeof user }>>({
    data: { user },
  });
}
