import {
  Sparkles,
  LayoutGrid,
  Users,
  LineChart,
  Bot,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    title: "AI scheduling engine",
    description:
      "Automatically balances time zones, speaker availability, and optimal attendance windows.",
    icon: Sparkles,
  },
  {
    title: "Unified event management",
    description:
      "Run registration, streaming, and attendee comms from one workspace.",
    icon: LayoutGrid,
  },
  {
    title: "Virtual networking",
    description:
      "Match attendees with AI-powered breakout recommendations.",
    icon: Users,
  },
  {
    title: "Automated analytics",
    description:
      "Track engagement, retention, and ROI with live dashboards.",
    icon: LineChart,
  },
];

const Solution = () => {
  return (
    <section className="relative bg-white dark:bg-slate-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/3 h-52 w-72 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-1 text-xs font-semibold text-[#b00b31]">
              <Bot className="h-4 w-4" />
              The solution
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
                One platform to orchestrate every virtual event
              </h2>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
                The AI-powered event hub replaces scattered tools with a single
                command center that keeps teams aligned and audiences engaged.
              </p>
            </div>

            <div className="grid gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 shadow-sm"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-lg font-semibold text-gray-900 dark:text-white">
                        {feature.title}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 p-6 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    Event Command Center
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Live dashboard overview
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#b00b31]">
                  <ArrowUpRight className="h-4 w-4" />
                  +32% engagement
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Registrations", value: "4,820", trend: "+18%" },
                  { label: "Live attendance", value: "3,945", trend: "+24%" },
                  { label: "Avg. watch time", value: "48 min", trend: "+12%" },
                  { label: "Sponsor leads", value: "1,120", trend: "+29%" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4"
                  >
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {metric.label}
                    </p>
                    <p className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">
                      {metric.value}
                    </p>
                    <p className="text-xs font-semibold text-emerald-600">
                      {metric.trend}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#b00b31]/20 bg-[#b00b31]/5 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      AI optimization
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Next best action
                    </p>
                  </div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#b00b31] text-white shadow-lg">
                    <Sparkles className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#b00b31]/10">
                  <div className="h-full w-[78%] rounded-full bg-[#b00b31]" />
                </div>
                <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                  Optimizing session lineup for peak attendance - 78% complete
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 hidden w-56 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 shadow-lg lg:block">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                AI optimization in progress
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#b00b31]/10 text-[#b00b31]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    Boosting engagement
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    +14% predicted lift
                  </p>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div className="h-full w-[64%] rounded-full bg-[#b00b31]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
