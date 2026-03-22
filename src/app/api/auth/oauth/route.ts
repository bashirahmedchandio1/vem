import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import {
  getBaseUrl,
  oauthPayloadSchema,
  sanitizeNextPath,
  type ApiResult,
} from "@/lib/auth-api";
import { createClient } from "@/utils/supabase/server";

export async function POST(request: Request) {
  const payload = oauthPayloadSchema.safeParse(await request.json());

  if (!payload.success) {
    return NextResponse.json<ApiResult<never>>(
      { error: "Invalid OAuth request." },
      { status: 400 },
    );
  }

  const supabase = await createClient(cookies());
  const next = sanitizeNextPath(payload.data.next, "/dashboard");
  const redirectTo = `${getBaseUrl(request)}/api/auth/callback?next=${encodeURIComponent(next)}`;
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: payload.data.provider,
    options: {
      redirectTo,
      skipBrowserRedirect: true,
    },
  });

  if (error || !data.url) {
    return NextResponse.json<ApiResult<never>>(
      { error: error?.message || "Unable to start OAuth sign in." },
      { status: 400 },
    );
  }

  return NextResponse.json<ApiResult<{ url: string }>>({
    data: { url: data.url },
  });
}
