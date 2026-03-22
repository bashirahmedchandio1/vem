"use client";

import { createClient } from "@/utils/supabase/client";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";
import type { ApiResult } from "./auth-api";

const supabase = createClient();

export const authClient = {
  getSession: async () => {
    return await supabase.auth.getSession();
  },
  onAuthStateChange: (callback: (event: AuthChangeEvent, session: Session | null) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  },
  signIn: {
    email: async ({ email, password, next }: { email: string; password: string; next?: string }) => {
      const response = await fetch("/api/auth/sign-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, next }),
      });
      return response.json();
    },
  },
  signUp: {
    email: async ({ email, password, name, role, next }: { email: string; password: string; name: string; role?: string; next?: string }) => {
      // Corrected URL from /api/auth/sign-in to /api/auth/sign-up
      const response = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name, role, next }),
      });
      return response.json();
    },
  },
  resetPasswordForEmail: async (email: string): Promise<ApiResult<{ message: string }>> => {
    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      return await response.json();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to send reset link.";
      return { error: message };
    }
  },
  updatePassword: async (password: string): Promise<ApiResult<{ message: string; redirectTo?: string }>> => {
    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      return await response.json();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to reset password.";
      return { error: message };
    }
  },
  signOut: async () => {
    const response = await fetch("/api/auth/sign-out", {
      method: "POST",
    });
    return response.json();
  },
  oauthSignIn: async (provider: string, next: string) => {
    const response = await fetch("/api/auth/oauth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ provider, next }),
    });
    return response.json();
  },
};
