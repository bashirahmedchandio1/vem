import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default async function Navbar() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white dark:bg-slate-950 dark:border-gray-700">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#b00b31]">
            <span className="text-sm font-bold text-white">VEM</span>
          </div>
          <span className="text-lg font-semibold text-gray-900">
            Virtual Event
          </span>
        </Link>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          {session?.user ? (
            <>
              <span className="text-sm font-medium text-gray-700">
                {session.user.name || session.user.email}
              </span>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex items-center justify-center rounded-md bg-[#b00b31] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#900a28]"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-md border border-[#b00b31] bg-transparent px-4 py-2 text-sm font-medium text-[#b00b31] transition-colors hover:bg-[#b00b31] hover:text-white"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
