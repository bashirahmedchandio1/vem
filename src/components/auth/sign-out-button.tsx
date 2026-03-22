"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSignOut = async () => {
    setIsLoading(true);
    const result = await authClient.signOut();
    setIsLoading(false);
    if (result.error) {
      console.error("Unable to sign out:", result.error);
      return;
    }
    router.push(result.data?.redirectTo ?? "/");
    router.refresh();
  };

  return (
    <Button type="button" variant="outline" onClick={handleSignOut} disabled={isLoading}>
      {isLoading ? "Signing out..." : "Sign out"}
    </Button>
  );
}
