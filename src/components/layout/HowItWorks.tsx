"use client";

import { motion } from "framer-motion";
import {
  CalendarPlus,
  Sparkles,
  Monitor,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    title: "Create Event",
    description: "Setup event details and sessions.",
    icon: CalendarPlus,
  },
  {
    title: "AI Optimizes Schedule",
    description:
      "AI automatically organizes sessions and tracks conflicts.",
    icon: Sparkles,
  },
  {
    title: "Host Your Event",
    description: "Launch the virtual conference environment.",
    icon: Monitor,
  },
  {
    title: "Analyze Results",
    description: "Get detailed event analytics.",
    icon: BarChart3,
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative bg-gray-50 dark:bg-slate-900 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-64 w-96 rounded-full bg-[#b00b31]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1 text-xs font-semibold text-[#b00b31]">
            Seamless workflow
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
            How it works
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300">
            From initial setup to post-event analysis, our platform handles the
            complexity so you can focus on the experience.
          </p>
        </div>

        <div className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 dark:bg-gray-800 -translate-y-12 z-0 opacity-50" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 shadow-sm transition-all duration-300 group-hover:border-[#b00b31] group-hover:shadow-md mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <div className="absolute top-0 flex h-8 w-8 -translate-y-4 items-center justify-center rounded-full bg-[#b00b31] text-xs font-bold text-white shadow-lg lg:left-1/2 lg:-translate-x-14">
                  {index + 1}
                </div>

                <div className="space-y-2 px-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-12">
                    <ArrowRight className="h-5 w-5 text-gray-300 dark:text-gray-600" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <button className="inline-flex items-center gap-2 rounded-full bg-[#b00b31] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#900a28] hover:scale-105 active:scale-95 cursor-pointer">
            Start your first event
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
