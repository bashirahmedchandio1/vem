import {
  Presentation,
  Building2,
  Rocket,
  Users,
  Megaphone,
} from "lucide-react";

const useCases = [
  {
    title: "Virtual Conferences",
    description: "Host multi-track events with keynotes, sessions, and expo halls.",
    icon: Presentation,
  },
  {
    title: "Corporate Webinars",
    description: "Deliver polished internal or external broadcasts with Q&A.",
    icon: Building2,
  },
  {
    title: "Startup Demo Days",
    description: "Showcase products to investors with scheduled live demos.",
    icon: Rocket,
  },
  {
    title: "Online Meetups",
    description: "Run community gatherings with networking and breakouts.",
    icon: Users,
  },
  {
    title: "Product Launch Events",
    description: "Build hype with live reveals, sessions, and post-event analytics.",
    icon: Megaphone,
  },
];

const UseCases = () => {
  return (
    <section
      id="use-cases"
      className="relative bg-white dark:bg-slate-950 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-8 h-48 w-72 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
            Use cases
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Built for every kind of virtual event
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300">
            From large-scale conferences to intimate meetups, the platform adapts
            to your audience and format.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <article
                key={useCase.title}
                className="group flex h-full flex-col gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-900 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {useCase.description}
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

export default UseCases;
