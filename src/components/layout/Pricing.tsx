import { Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    description: "Perfect for small webinars and internal sessions.",
    features: ["Small webinars", "Limited attendees", "Basic analytics"],
    cta: "Start with Starter",
    highlighted: false,
  },
  {
    name: "Pro",
    description: "Everything you need for full-scale virtual conferences.",
    features: ["Full virtual conferences", "Advanced analytics", "AI scheduling"],
    cta: "Go Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Tailored experiences with concierge-level support.",
    features: ["Custom integrations", "Dedicated support", "Security reviews"],
    cta: "Talk to sales",
    highlighted: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="relative bg-white dark:bg-slate-950 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-56 w-80 -translate-x-1/2 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Plans built for every event stage
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Start small, scale fast, and keep the same powerful AI backbone.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className={[
                "relative flex h-full flex-col gap-6 rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg",
                tier.highlighted
                  ? "border-[#b00b31] bg-gray-50 dark:bg-slate-900"
                  : "border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950",
              ].join(" ")}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 right-6 inline-flex items-center gap-2 rounded-full bg-[#b00b31] px-3 py-1 text-xs font-semibold text-white shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" />
                  Most popular
                </div>
              )}
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {tier.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {tier.description}
                </p>
              </div>

              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#b00b31]/10 text-[#b00b31]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={[
                  "mt-auto inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition",
                  tier.highlighted
                    ? "bg-[#b00b31] text-white shadow-lg hover:bg-[#900a28]"
                    : "border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:border-[#b00b31] hover:text-[#b00b31]",
                ].join(" ")}
                type="button"
              >
                {tier.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
