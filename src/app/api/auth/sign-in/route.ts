import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  getDefaultRedirectForRole,
  getUserRole,
  sanitizeNextPath,
  signInPayloadSchema,
  type ApiResult,
} from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  const payload = signInPayloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json<ApiResult<never>>(
      { error: "Invalid sign-in request: " + payload.error.issues.map((i: { message: string }) => i.message).join(", ") },
      { status: 400 },
    );
  }

  const supabase = await createClient(cookies());
  const { data, error } = await supabase.auth.signInWithPassword({
    email: payload.data.email,
    password: payload.data.password,
  });

  if (error) {
    return NextResponse.json<ApiResult<never>>(
      { error: error.message || "Unable to sign in." },
      { status: 400 },
    );
  }

  const role = await getUserRole(
    supabase,
    data.user.id,
    data.user.user_metadata?.role,
  );

  return NextResponse.json<ApiResult<{ redirectTo: string }>>({
    data: {
      redirectTo:
        (payload.data.next ? sanitizeNextPath(payload.data.next) : null) ??
        getDefaultRedirectForRole(role),
    },
  });
}
