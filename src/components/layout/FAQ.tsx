"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Can I host large conferences?",
    answer:
      "Yes. The platform supports multi-track, large-scale events with scalable infrastructure and audience management.",
  },
  {
    question: "Does the platform support live streaming?",
    answer:
      "Absolutely. Stream keynotes and sessions in real time with built-in moderation and Q&A tools.",
  },
  {
    question: "Can attendees network with each other?",
    answer:
      "Yes. Attendees can connect through smart matchmaking, chat, and hosted breakout sessions.",
  },
  {
    question: "Is there AI schedule optimization?",
    answer:
      "AI automatically organizes sessions, resolves conflicts, and suggests the best time slots.",
  },
];

const FAQ = () => {
  return (
    <section
      id="faq"
      className="relative bg-gray-50 dark:bg-slate-900 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-8 h-48 w-72 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Answers to common questions
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Remove friction and make decisions faster with clear answers.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 p-6 sm:p-8 shadow-sm">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger className="text-base text-gray-900 dark:text-white">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
