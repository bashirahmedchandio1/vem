"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const verified = searchParams.get("verified") === "1";
  const verifyRequested = searchParams.get("verify") === "1";
  const resetDone = searchParams.get("reset") === "1";

  const handleOAuth = async (provider: "google" | "github") => {
    const next = searchParams.get("next") ?? "/dashboard";
    const result = await authClient.oauthSignIn(provider, next);
    if (result.error) {
      toast.error(result.error.message ?? "Unable to sign in.");
      return;
    }
    if (result.data?.url) {
      window.location.assign(result.data.url);
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const result = await authClient.signIn.email({
      email,
      password,
      next: searchParams.get("next") ?? undefined,
    });

    setIsLoading(false);

    if (result.error) {
      const message = result.error.message ?? "Unable to sign in.";
      if (message.toLowerCase().includes("email")) {
        toast.error("Please verify your email before signing in.");
      } else {
        toast.error(message);
      }
      return;
    }

    toast.success("Signed in successfully!");
    router.push(result.data?.redirectTo ?? "/dashboard");
    router.refresh();
  };

  return (
    <Card className="w-full max-w-md border-gray-200 bg-white/90 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.6)] backdrop-blur">
      <CardHeader>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#b00b31]/10 px-3 py-1 text-xs font-semibold text-[#b00b31]">
          Virtual Event Management
        </div>
        <CardTitle className="mt-3 text-2xl">Sign in</CardTitle>
        <CardDescription>
          Welcome back. Use your email and password to continue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <button
            type="button"
            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            onClick={() => handleOAuth("google")}
          >
            Continue with Google
          </button>
          <button
            type="button"
            className="w-full rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            onClick={() => handleOAuth("github")}
          >
            Continue with GitHub
          </button>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            <span>Or use email</span>
            <span className="h-px flex-1 bg-border" />
          </div>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          {verified ? (
            <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              Your email is verified. You can sign in now.
            </p>
          ) : null}
          {verifyRequested ? (
            <p className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-sm text-blue-700">
              We sent a verification link. Please check your inbox.
            </p>
          ) : null}
          {resetDone ? (
            <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              Password updated. Please sign in with your new password.
            </p>
          ) : null}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="/forgot-password"
                className="text-xs text-primary underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-[#b00b31] text-white hover:bg-[#900a28]"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          No account?{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/sign-up"
          >
            Create one
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
