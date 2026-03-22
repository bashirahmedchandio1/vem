import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  forgotPasswordPayloadSchema,
  getBaseUrl,
  type ApiResult,
} from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  const payload = forgotPasswordPayloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json<ApiResult<never>>(
      { error: "Invalid password reset request." },
      { status: 400 },
    );
  }

  const supabase = await createClient(cookies());
  const redirectTo = `${getBaseUrl(request)}/api/auth/callback?next=${encodeURIComponent("/reset-password")}`;
  const { error } = await supabase.auth.resetPasswordForEmail(payload.data.email, {
    redirectTo,
  });

  if (error) {
    return NextResponse.json<ApiResult<never>>(
      { error: error.message || "Unable to send reset link." },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResult<{ message: string }>>({
    data: {
      message: "If this email exists, we sent a reset link. Please check your inbox.",
    },
  });
}
