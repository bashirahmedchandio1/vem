import Link from "next/link";
import { getServerUser } from "@/lib/auth";
import { elevatedRoles } from "@/lib/auth-roles";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default async function Navbar() {
  const { user, role } = await getServerUser();
  const isElevated = role ? elevatedRoles.includes(role) : false;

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

        {/* Attendee Nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-gray-600 md:flex">
          <Link href="/events" className="hover:text-[#b00b31]">
            Discover
          </Link>
          <Link href="/events" className="hover:text-[#b00b31]">
            Upcoming
          </Link>
          {user ? (
            <>
              <Link href="/tickets" className="hover:text-[#b00b31]">
                My Tickets
              </Link>
              <Link href="/tickets" className="hover:text-[#b00b31]">
                My Events
              </Link>
            </>
          ) : null}
          <Link href="/#demo" className="hover:text-[#b00b31]">
            How it works
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {isElevated ? (
                <Link
                  href="/dashboard"
                  className="hidden rounded-md border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-[#b00b31]/40 hover:text-[#b00b31] md:inline-flex"
                >
                  Organizer console
                </Link>
              ) : null}
              <div className="hidden items-center gap-2 text-xs text-gray-500 md:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {user.name || user.email}
              </div>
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
