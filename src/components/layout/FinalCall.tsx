import { ArrowRight, CalendarCheck } from "lucide-react";

const FinalCall = () => {
  return (
    <section
      id="final-call"
      className="relative bg-white dark:bg-slate-950 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center gap-6 rounded-3xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-900 p-10 sm:p-14 shadow-lg">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#b00b31]/10 text-[#b00b31]">
            <CalendarCheck className="h-7 w-7" />
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
              Ready to host your next standout virtual event?
            </h2>
            <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
              Launch faster, keep attendees engaged, and measure impact with
              precision.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-[#b00b31] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#900a28] hover:scale-105 active:scale-95">
              Start Hosting Your Event
              <ArrowRight className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 px-6 py-3 text-sm font-semibold text-gray-900 dark:text-white transition hover:border-[#b00b31] hover:text-[#b00b31]">
              Book Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCall;
