"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import { authRoles, defaultAuthRole } from "@/lib/auth-roles";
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

export default function SignUpForm() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<string>(defaultAuthRole);
  const [isLoading, setIsLoading] = React.useState(false);
  const signupRoles = React.useMemo(
    () => authRoles.filter((value) => value !== "admin"),
    [],
  );

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const result = await authClient.signUp.email({
      name,
      email,
      password,
      role,
    });

    setIsLoading(false);

    if (result.error) {
      toast.error(result.error.message ?? "Unable to create account.");
      return;
    }

    toast.success("Account created! Check your email to verify.");
    router.push(result.data?.redirectTo ?? "/sign-in?verify=1");
    router.refresh();
  };

  return (
    <Card className="w-full max-w-md border-gray-200 bg-white/90 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.6)] backdrop-blur">
      <CardHeader>
        <div className="inline-flex items-center gap-2 rounded-full bg-[#b00b31]/10 px-3 py-1 text-xs font-semibold text-[#b00b31]">
          Virtual Event Management
        </div>
        <CardTitle className="mt-3 text-2xl">Create account</CardTitle>
        <CardDescription>
          Start managing your virtual events with a new account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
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
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Account type</Label>
            <select
              id="role"
              name="role"
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              required
            >
              {signupRoles.map((value) => (
                <option key={value} value={value}>
                  {value === "attendee"
                    ? "Attendee"
                    : value === "organizer"
                      ? "Organizer"
                      : "Admin"}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground">
              Admin access is only granted by the platform owner.
            </p>
          </div>
          <Button
            type="submit"
            className="w-full bg-[#b00b31] text-white hover:bg-[#900a28]"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Create account"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/sign-in"
          >
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
