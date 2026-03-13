import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white via-rose-50/40 to-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="flex items-center gap-3 rounded-full border border-rose-100 bg-white/80 px-5 py-2 shadow-sm">
          <Loader2 className="h-5 w-5 animate-spin text-[#b00b31]" />
          <span className="text-sm font-medium text-gray-700">
            Preparing your workspace
          </span>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-gray-900">
            Loading your event hub
          </h1>
          <p className="text-sm text-gray-600">
            Just a moment while we sync the latest updates.
          </p>
        </div>
        <div className="w-full max-w-sm">
          <div className="h-2 overflow-hidden rounded-full bg-rose-100">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-[#b00b31]" />
          </div>
        </div>
      </div>
    </div>
  );
}
