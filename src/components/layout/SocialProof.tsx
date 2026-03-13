const logos = [
  "Skyline",
  "NovaEvents",
  "Pulse",
  "Lumen",
  "Voyage",
  "Brightside",
];

const stats = [
  { label: "Events hosted", value: "10,000+" },
  { label: "Attendees", value: "1M+" },
  { label: "Countries", value: "120+" },
];

const SocialProof = () => {
  return (
    <section className="relative bg-white dark:bg-slate-950">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 h-40 w-80 -translate-x-1/2 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center gap-8">
          <div className="text-center space-y-2">
            <p className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
              Trusted by event teams worldwide
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
              Powering the most engaging virtual events
            </h2>
          </div>

          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <div
                key={logo}
                className="flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60 px-4 py-6 text-sm font-semibold text-gray-600 dark:text-gray-300"
              >
                {logo}
              </div>
            ))}
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-6 py-5 text-center shadow-sm"
              >
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
