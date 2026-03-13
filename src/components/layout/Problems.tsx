import {
  CalendarClock,
  Users,
  Link as LinkIcon,
  LayoutGrid,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

const painPoints = [
  {
    title: "Difficult scheduling",
    description:
      "Coordinating speakers, time zones, and last-minute changes takes hours of manual effort.",
    icon: CalendarClock,
  },
  {
    title: "Low audience engagement",
    description:
      "Attendees drop off when sessions feel static and lack interactive touchpoints.",
    icon: Users,
  },
  {
    title: "Poor networking experience",
    description:
      "Traditional platforms fail to create meaningful attendee connections.",
    icon: LinkIcon,
  },
  {
    title: "Fragmented event tools",
    description:
      "Teams juggle multiple dashboards for ticketing, streaming, and analytics.",
    icon: LayoutGrid,
  },
];

const Problems = () => {
  return (
    <section className="relative bg-gray-50 dark:bg-slate-900">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 right-0 h-48 w-64 rounded-full bg-blue-500/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/60 px-3 py-1 text-xs font-semibold text-[#b00b31]">
              <AlertTriangle className="h-4 w-4" />
              The old way hurts
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
                Virtual events still feel disconnected
              </h2>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
                Legacy platforms turn every event into a patchwork of tools. Your
                team spends more time troubleshooting than creating memorable
                moments.
              </p>
            </div>

            <div className="grid gap-4">
              {painPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="flex gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 shadow-sm"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {point.title}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 p-6 shadow-xl">
            <div className="absolute -top-4 right-6 rounded-full bg-[#b00b31] px-3 py-1 text-xs font-semibold text-white">
              Comparison
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Traditional stack
                </p>
                <div className="mt-4 space-y-3">
                  {[
                    "Spreadsheet scheduling",
                    "Multiple streaming tools",
                    "Manual reminders",
                    "Limited analytics",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600">
                        <span className="text-xs">!</span>
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-[#b00b31]">
                <ArrowRight className="h-4 w-4" />
                Replace with one AI-powered platform
              </div>

              <div className="rounded-2xl border border-[#b00b31]/30 bg-[#b00b31]/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#b00b31]">
                  Virtual event management
                </p>
                <div className="mt-4 space-y-3">
                  {[
                    "Smart scheduling with AI",
                    "Built-in engagement tools",
                    "Attendee matchmaking",
                    "Unified analytics dashboard",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-200">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#b00b31] text-white">
                        <span className="text-xs">?</span>
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problems;
