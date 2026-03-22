import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { type AuthRole } from "@/lib/auth-roles";

export const signInPayloadSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  next: z.string().optional(),
});

export const signUpPayloadSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  role: z.string().optional(),
});

export const oauthPayloadSchema = z.object({
  provider: z.enum(["google", "github"]),
  next: z.string().optional().default("/dashboard"),
});

export const forgotPasswordPayloadSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordPayloadSchema = z.object({
  password: z.string().min(6),
});

export const callbackQuerySchema = z.object({
  code: z.string().optional(),
  token_hash: z.string().optional(),
  type: z.string().optional(),
  next: z.string().optional(),
});

export type ApiResult<T> = {
  data?: T;
  error?: string;
};

export async function getUserRole(
  supabase: SupabaseClient,
  userId: string,
  metadataRole?: string
): Promise<AuthRole> {
  if (metadataRole) return metadataRole as AuthRole;

  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  return (data?.role as AuthRole) || "attendee";
}

export async function getSessionUser(supabase: SupabaseClient) {
  const { data: { user } } = await supabase.auth.getUser();
  return user ?? null;
}

export function getDefaultRedirectForRole(role: AuthRole): string {
  if (role === "organizer" || role === "admin") return "/dashboard";
  return "/events";
}

export function sanitizeNextPath(path: string, fallback = "/dashboard"): string {
  if (path.startsWith("/") && !path.startsWith("//")) return path;
  return fallback;
}

export function getBaseUrl(request: Request): string {
  const host = request.headers.get("host") || "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  return `${protocol}://${host}`;
}
