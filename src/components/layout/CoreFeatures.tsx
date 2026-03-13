import {
  CalendarClock,
  Building2,
  Users,
  Mic2,
  BarChart3,
  Ticket,
} from "lucide-react";

const features = [
  {
    title: "AI Event Scheduling",
    description:
      "Automatically optimize sessions and avoid conflicts.",
    icon: CalendarClock,
  },
  {
    title: "Virtual Conference Halls",
    description: "Immersive environments for keynotes and sessions.",
    icon: Building2,
  },
  {
    title: "Smart Networking",
    description: "AI matches attendees with relevant people.",
    icon: Users,
  },
  {
    title: "Speaker Management",
    description: "Manage speakers, sessions, and content.",
    icon: Mic2,
  },
  {
    title: "Real-time Analytics",
    description: "Track engagement, attendance, and session popularity.",
    icon: BarChart3,
  },
  {
    title: "Ticketing & Registration",
    description:
      "Simple event registration with automated workflows.",
    icon: Ticket,
  },
];

const CoreFeatures = () => {
  return (
    <section className="relative bg-gray-50 dark:bg-slate-900">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-10 h-40 w-56 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
            Core capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Everything you need to deliver standout virtual events
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Launch, scale, and analyze virtual experiences with an AI-first
            platform built for modern event teams.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreFeatures;
