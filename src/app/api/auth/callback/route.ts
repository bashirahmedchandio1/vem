import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  callbackQuerySchema,
  getDefaultRedirectForRole,
  getUserRole,
  sanitizeNextPath,
} from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const payload = callbackQuerySchema.safeParse({
    code: url.searchParams.get("code") ?? undefined,
    next: url.searchParams.get("next") ?? undefined,
    token_hash: url.searchParams.get("token_hash") ?? undefined,
    type: url.searchParams.get("type") ?? undefined,
  });

  const supabase = await createClient(cookies());

  if (!payload.success) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const { code, next, token_hash, type } = payload.data;

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  } else if (token_hash && type) {
    const { error } = await supabase.auth.verifyOtp({
      token_hash,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      type: type as any,
    });

    if (error) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const safeNext = next ? sanitizeNextPath(next) : null;
  const redirectTo =
    safeNext ||
    (user
      ? getDefaultRedirectForRole(
          await getUserRole(supabase, user.id, user.user_metadata?.role),
        )
      : "/sign-in");

  return NextResponse.redirect(new URL(redirectTo, request.url));
}
