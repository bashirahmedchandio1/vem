import { Facebook, Linkedin, Twitter } from "lucide-react";

const linkGroups = [
  {
    title: "Product",
    links: ["Features", "How it works", "Pricing", "Integrations"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help center", "Guides", "Status"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Security", "Compliance"],
  },
];

const socials = [
  { name: "Twitter", icon: Twitter },
  { name: "LinkedIn", icon: Linkedin },
  { name: "Facebook", icon: Facebook },
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#fca5a5]">
              Virtual Event Platform
            </p>
            <h2 className="text-2xl font-semibold">
              Create memorable virtual experiences with AI-first tooling.
            </h2>
            <p className="max-w-md text-sm text-slate-300">
              Plan, launch, and analyze virtual conferences with an all-in-one
              platform built for modern event teams.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <p className="text-sm font-semibold text-slate-200">
                  {group.title}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-400">
                  {group.links.map((link) => (
                    <li key={link}>
                      <span className="cursor-pointer transition hover:text-white">
                        {link}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            © 2026 Virtual Event Platform. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <span
                  key={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 transition hover:text-white hover:border-slate-500"
                  aria-label={social.name}
                >
                  <Icon className="h-4 w-4" />
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
