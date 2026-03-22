import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Account",
    template: "%s | Account",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-8rem] h-96 w-96 rounded-full bg-[#b00b31]/10 blur-3xl" />
        <div className="absolute bottom-[-6rem] left-[-6rem] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-[#b00b31]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid w-full items-stretch gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="hidden lg:flex flex-col justify-between rounded-3xl border border-[#b00b31]/10 bg-gradient-to-br from-[#b00b31] via-[#b00b31]/90 to-[#7a0822] p-10 text-white shadow-[0_30px_80px_-40px_rgba(176,11,49,0.7)]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                VEM Platform
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-tight">
                Welcome back to the virtual events command center.
              </h1>
              <p className="mt-4 text-sm text-white/80">
                Manage speakers, sessions, and monetization in one place.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-white/70">
                  Next keynote
                </p>
                <p className="mt-2 text-lg font-semibold">Global Innovation Summit</p>
                <p className="text-sm text-white/70">Apr 18, 2026 · 2:00 PM</p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-white/70">
                  Engagement uplift
                </p>
                <p className="mt-2 text-2xl font-semibold">+18%</p>
                <p className="text-sm text-white/70">Last 30 days</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
