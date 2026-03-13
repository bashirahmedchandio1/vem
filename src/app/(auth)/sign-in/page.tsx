import type { Metadata } from "next";

import SignInForm from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Access your virtual event workspace.",
  alternates: { canonical: "/sign-in" },
};

export default function SignInPage() {
  return <SignInForm />;
}
