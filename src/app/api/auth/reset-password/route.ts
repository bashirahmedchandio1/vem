import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { resetPasswordPayloadSchema, type ApiResult } from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  const payload = resetPasswordPayloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json<ApiResult<never>>(
      { error: "Invalid password reset request." },
      { status: 400 },
    );
  }

  const supabase = await createClient(cookies());
  const { error } = await supabase.auth.updateUser({
    password: payload.data.password,
  });

  if (error) {
    return NextResponse.json<ApiResult<never>>(
      { error: error.message || "Unable to update password." },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResult<{ redirectTo: string }>>({
    data: { redirectTo: "/sign-in?reset=1" },
  });
}
