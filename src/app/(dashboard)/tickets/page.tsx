"use client";

import { 
  Ticket, 
  Calendar, 
  MapPin, 
  Search, 
  Filter, 
  Monitor,
  Video,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const myTickets = [
  {
    id: "REG-901",
    event: {
      id: "1",
      title: "Global Tech Summit 2024",
      date: "Oct 24, 2024",
      time: "10:00 AM EST",
      location: "Virtual Stage A",
      banner: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80"
    },
    tier: "VIP Pass",
    status: "active",
    price: "$299.00"
  },
  {
    id: "REG-905",
    event: {
      id: "3",
      title: "AI & Future of Work Conference",
      date: "Nov 12, 2024",
      time: "09:00 AM PST",
      location: "Main Auditorium",
      banner: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
    },
    tier: "General Admission",
    status: "active",
    price: "$49.00"
  }
];

export default function MyTicketsPage() {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex items-baseline justify-between shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Access Your Experience</h1>
          <p className="text-gray-500 mt-1">Manage your registrations and enter virtual event rooms.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
         {[
             { label: "Active Tickets", value: "2", icon: Ticket, color: "text-[#b00b31] bg-[#b00b31]/5" },
             { label: "Past Events", value: "14", icon: Calendar, color: "text-gray-500 bg-gray-50 dark:bg-slate-900" },
             { label: "Hours Attended", value: "32.5", icon: Monitor, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30" },
             { label: "Community Rank", value: "Elite", icon: Monitor, color: "text-blue-500 bg-blue-50 dark:bg-blue-950/30" }
         ].map((stat, i) => (
             <div key={i} className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-4">
                 <div className={cn("h-12 w-12 rounded-2xl flex items-center justify-center shrink-0", stat.color)}>
                     <stat.icon className="h-6 w-6" />
                 </div>
                 <div>
                     <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                     <p className="text-2xl font-black text-gray-900 dark:text-white leading-none">{stat.value}</p>
                 </div>
             </div>
         ))}
      </div>

      <div className="flex-1 min-h-0 space-y-6">
          <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Confirmed Registrations</h2>
              <div className="flex items-center gap-2">
                  <div className="relative hidden sm:block">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                      <input type="text" placeholder="Search events..." className="h-9 w-64 pl-9 pr-4 text-xs bg-gray-50 dark:bg-slate-900 border-none rounded-xl focus:ring-1 focus:ring-[#b00b31]" />
                  </div>
                  <Button variant="outline" size="sm" className="rounded-xl border-gray-200 dark:border-gray-800 h-9">
                      <Filter className="h-3.5 w-3.5 mr-2" />
                      Filter
                  </Button>
              </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
              {myTickets.map((ticket) => (
                  <div key={ticket.id} className="group bg-white dark:bg-slate-950 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-[#b00b31]/5 transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
                      <div className="md:w-64 h-48 md:h-auto overflow-hidden shrink-0 relative">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={ticket.event.banner} alt={ticket.event.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                          <div className="absolute top-4 left-4">
                              <Badge className="bg-white/90 backdrop-blur-md text-[#b00b31] border-none font-black text-[10px] uppercase tracking-tighter">
                                  {ticket.tier}
                              </Badge>
                          </div>
                      </div>
                      <div className="flex-1 p-8 flex flex-col justify-between">
                          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                              <div className="space-y-2">
                                  <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight leading-tight group-hover:text-[#b00b31] transition-colors">
                                      {ticket.event.title}
                                  </h3>
                                  <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-500">
                                      <div className="flex items-center gap-1.5">
                                          <Calendar className="h-4 w-4 text-[#b00b31]" />
                                          {ticket.event.date}
                                      </div>
                                      <div className="flex items-center gap-1.5">
                                          <MapPin className="h-4 w-4 text-[#b00b31]" />
                                          {ticket.event.location}
                                      </div>
                                  </div>
                              </div>
                              <div className="text-right shrink-0">
                                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Pass Identity</p>
                                  <p className="text-sm font-mono font-bold text-gray-900 dark:text-white">{ticket.id}</p>
                              </div>
                          </div>

                          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-gray-50 dark:border-gray-900">
                              <div className="flex items-center gap-6 w-full sm:w-auto">
                                  <div className="flex flex-col">
                                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Status</span>
                                      <span className="text-sm font-bold text-emerald-500 flex items-center gap-1.5">
                                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                          {ticket.status}
                                      </span>
                                  </div>
                                  <div className="h-8 w-px bg-gray-100 dark:bg-gray-800" />
                                  <div className="flex flex-col text-right sm:text-left">
                                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Time</span>
                                      <span className="text-sm font-bold text-gray-900 dark:text-white uppercase">{ticket.event.time}</span>
                                  </div>
                              </div>
                              <Link href={`/admin-panel/events/${ticket.event.id}/room`} className="w-full sm:w-auto">
                                  <Button className="w-full sm:w-auto bg-[#b00b31] hover:bg-[#900a28] rounded-2xl h-14 px-8 font-black text-sm shadow-lg shadow-[#b00b31]/20 group/btn">
                                      <Video className="mr-3 h-5 w-5" />
                                      Enter Virtual Room
                                      <ChevronRight className="ml-3 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                                  </Button>
                              </Link>
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
}
