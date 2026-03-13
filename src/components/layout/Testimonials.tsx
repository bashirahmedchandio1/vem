import Image from "next/image";
import { Quote } from "lucide-react";

const avatar = (initials: string, color: string) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.9"/>
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="28" fill="url(#g)"/>
      <text x="50%" y="54%" text-anchor="middle" font-size="30" font-family="Arial" fill="white" font-weight="700">
        ${initials}
      </text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const testimonials = [
  {
    quote:
      "This platform made running our global virtual conference effortless.",
    name: "Avery Chen",
    title: "Event Director",
    company: "Northwind Summit",
    avatar: avatar("AC", "#b00b31"),
  },
  {
    quote:
      "We cut planning time in half and attendees loved the smart scheduling.",
    name: "Diego Ramos",
    title: "Head of Marketing",
    company: "Lumen Labs",
    avatar: avatar("DR", "#f97316"),
  },
  {
    quote:
      "The analytics and session insights helped us refine our launch strategy.",
    name: "Priya Patel",
    title: "Growth Lead",
    company: "Orbit AI",
    avatar: avatar("PP", "#0ea5e9"),
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative bg-gray-50 dark:bg-slate-900 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-10 h-56 w-72 rounded-full bg-[#b00b31]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Trusted by event teams worldwide
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-gray-600 dark:text-gray-300">
            Event organizers rely on the platform to deliver polished,
            high-impact virtual experiences.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="group flex h-full flex-col gap-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-950 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center gap-3 text-[#b00b31]">
                <Quote className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Event organizer
                </span>
              </div>
              <p className="text-base font-medium text-gray-900 dark:text-white">
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <Image
                  src={testimonial.avatar}
                  alt={`${testimonial.name} profile`}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-2xl object-cover"
                  unoptimized
                />
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {testimonial.title} - {testimonial.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
