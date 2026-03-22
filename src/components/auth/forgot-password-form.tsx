"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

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

export default function ForgotPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setStatus(null);
    setIsLoading(true);

    try {
      const result = await authClient.resetPasswordForEmail(email);

      if (result.error) {
        setError(result.error);
        return;
      }

      setStatus(
        result.data?.message ??
          "If this email exists, we sent a reset link. Please check your inbox.",
      );
      router.refresh();
    } catch {
      setError("Unable to send reset link.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border-gray-200 bg-white/90 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.6)] backdrop-blur">
      <CardHeader>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#b00b31]/10 px-3 py-1 text-xs font-semibold text-[#b00b31]">
          Virtual Event Management
        </div>
        <CardTitle className="mt-3 text-2xl">Reset your password</CardTitle>
        <CardDescription>
          Enter your email and we will send a password reset link.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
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
          {status ? (
            <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {status}
            </p>
          ) : null}
          {error ? (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          ) : null}
          <Button
            type="submit"
            className="w-full bg-[#b00b31] text-white hover:bg-[#900a28]"
            disabled={isLoading}
          >
            {isLoading ? "Sending link..." : "Send reset link"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <button
          type="button"
          onClick={() => router.push("/sign-in")}
          className="text-sm text-muted-foreground underline-offset-4 hover:underline"
        >
          Back to sign in
        </button>
      </CardFooter>
    </Card>
  );
}
