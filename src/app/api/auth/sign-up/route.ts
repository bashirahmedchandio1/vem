import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { getBaseUrl, signUpPayloadSchema, type ApiResult } from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  const payload = signUpPayloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json<ApiResult<never>>(
      { error: "Invalid sign-up request: " + payload.error.issues.map((i: { message: string }) => i.message).join(", ") },
      { status: 400 },
    );
  }

  const supabase = await createClient(cookies());
  const redirectTo = `${getBaseUrl(request)}/api/auth/callback?next=${encodeURIComponent("/sign-in?verified=1")}`;
  const { name, email, password, role } = payload.data;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: redirectTo,
      data: {
        full_name: name,
        role,
      },
    },
  });

  if (error) {
    return NextResponse.json<ApiResult<never>>(
      { error: error.message || "Unable to create account." },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResult<{ redirectTo: string }>>({
    data: { redirectTo: "/sign-in?verify=1" },
  });
}
