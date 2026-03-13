"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Users,
  Video,
  MessageSquare,
  BarChart3,
  Clock,
  Globe,
  Sparkles,
  Mic,
  HandMetal,
  Monitor,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type DemoTab = "dashboard" | "lobby" | "scheduler";

const tabs: { id: DemoTab; label: string }[] = [
  { id: "dashboard", label: "Event Dashboard" },
  { id: "lobby", label: "Attendee Lobby" },
  { id: "scheduler", label: "Session Scheduler" },
];

export default function ProductDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("dashboard");
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const dashboardStats = [
    { label: "Total Attendees", value: "2,485", change: "+12%", positive: true },
    { label: "Active Sessions", value: "8", change: "+2", positive: true },
    { label: "Engagement Rate", value: "87%", change: "+5%", positive: true },
    { label: "Avg. Watch Time", value: "42m", change: "-3m", positive: false },
  ];

  const upcomingSessions = [
    { time: "2:00 PM", title: "Keynote: Future of Tech", speaker: "Sarah Chen", status: "live" },
    { time: "3:30 PM", title: "AI Workshop", speaker: "Mark Johnson", status: "upcoming" },
    { time: "5:00 PM", title: "Panel Discussion", speaker: "Various", status: "upcoming" },
  ];

  const lobbyAttendees = [
    { name: "Alex M.", company: "TechCorp", status: "online" },
    { name: "Jordan L.", company: "InnovateLabs", status: "online" },
    { name: "Sam K.", company: "StartupXYZ", status: "away" },
    { name: "Taylor R.", company: "DigitalFirst", status: "online" },
  ];

  const scheduledEvents = [
    { date: "Mar 15", title: "Product Launch", attendees: 450, status: "confirmed" },
    { date: "Mar 22", title: "Tech Webinar", attendees: 280, status: "confirmed" },
    { date: "Apr 05", title: "Q1 Review Meeting", attendees: 120, status: "draft" },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % tabs.length);
    setActiveTab(tabs[(currentSlide + 1) % tabs.length].id);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + tabs.length) % tabs.length);
    setActiveTab(tabs[(currentSlide - 1 + tabs.length) % tabs.length].id);
  };

  return (
    <section id="demo" className="py-20 bg-gray-50 dark:bg-slate-900">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            See Our Platform in Action
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore the intuitive interfaces that make virtual event management effortless
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex justify-center gap-2 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setCurrentSlide(tabs.findIndex((t) => t.id === tab.id));
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-[#b00b31] text-white"
                    : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700"
        >
          {activeTab === "dashboard" && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Event Dashboard - Tech Summit 2026
                  </h3>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                  <Button size="sm" className="bg-[#b00b31] hover:bg-[#900a28]">
                    <Video className="w-4 h-4 mr-2" />
                    Go Live
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {dashboardStats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4"
                  >
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </p>
                    <div className="flex items-end gap-2">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {stat.value}
                      </p>
                      <span
                        className={`text-xs font-medium ${
                          stat.positive ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {stat.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Upcoming Sessions
                  </h4>
                  <div className="space-y-3">
                    {upcomingSessions.map((session, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              session.status === "live"
                                ? "bg-green-500"
                                : "bg-gray-300"
                            }`}
                          ></div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {session.title}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {session.speaker}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {session.time}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                            {session.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Engagement Overview
                  </h4>
                  <div className="h-40 flex items-end gap-2">
                    {[65, 80, 45, 90, 75, 85, 95].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div
                          className="w-full bg-[#b00b31] rounded-t"
                          style={{ height: `${height}%` }}
                        ></div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "lobby" && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-[#b00b31]" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    Attendee Lobby - Welcome Experience
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    2,485 online
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4" />
                    156 chat messages
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-gradient-to-br from-[#b00b31] to-[#900a28] rounded-xl p-6 text-white">
                    <h4 className="text-2xl font-bold mb-2">Tech Summit 2026</h4>
                    <p className="opacity-90 mb-4">
                      The Premier Virtual Conference for Technology Innovation
                    </p>
                    <div className="flex gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        Mar 12-14, 2026
                      </span>
                      <span className="flex items-center gap-1">
                        <Globe className="w-4 h-4" />
                        Global Event
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                        Networking
                      </h4>
                      <div className="space-y-2">
                        {lobbyAttendees.map((attendee, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-2 bg-white dark:bg-gray-800 rounded-lg"
                          >
                            <div className="relative">
                              <div className="w-8 h-8 rounded-full bg-[#b00b31]/20 flex items-center justify-center">
                                <span className="text-xs font-medium text-[#b00b31]">
                                  {attendee.name.charAt(0)}
                                </span>
                              </div>
                              <div
                                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-gray-800 ${
                                  attendee.status === "online"
                                    ? "bg-green-500"
                                    : "bg-yellow-500"
                                }`}
                              ></div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                {attendee.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                {attendee.company}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                        Quick Actions
                      </h4>
                      <div className="space-y-2">
                        <button className="w-full flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <MessageSquare className="w-4 h-4 text-[#b00b31]" />
                          <span className="text-sm text-gray-900 dark:text-white">
                            Open Chat
                          </span>
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <Users className="w-4 h-4 text-[#b00b31]" />
                          <span className="text-sm text-gray-900 dark:text-white">
                            View Attendees
                          </span>
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                          <Sparkles className="w-4 h-4 text-[#b00b31]" />
                          <span className="text-sm text-gray-900 dark:text-white">
                            AI Recommendations
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                    Event Schedule
                  </h4>
                  <div className="space-y-3">
                    {upcomingSessions.map((session, i) => (
                      <div
                        key={i}
                        className="p-3 bg-white dark:bg-gray-800 rounded-lg border-l-4 border-[#b00b31]"
                      >
                        <p className="text-xs text-[#b00b31] font-medium">
                          {session.time}
                        </p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {session.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {session.speaker}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "scheduler" && (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#b00b31]" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    AI-Powered Session Scheduler
                  </h3>
                </div>
                <Button size="sm" className="bg-[#b00b31] hover:bg-[#900a28]">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Optimize with AI
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        Upcoming Events
                      </h4>
                      <Button size="sm" variant="outline">
                        + Add Event
                      </Button>
                    </div>
                    <div className="space-y-3">
                      {scheduledEvents.map((event, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#b00b31]/10 flex items-center justify-center">
                              <Calendar className="w-5 h-5 text-[#b00b31]" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">
                                {event.title}
                              </p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {event.date} - {event.attendees} attendees
                              </p>
                            </div>
                          </div>
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
                              event.status === "confirmed"
                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                            }`}
                          >
                            {event.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-500/10 to-[#b00b31]/10 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-[#b00b31]" />
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        AI Suggestions
                      </h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg">
                        <span className="text-green-500 text-sm">OK</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Move &quot;Tech Workshop&quot; to 2:30 PM for 23% higher attendance
                        </p>
                      </div>
                      <div className="flex items-start gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg">
                        <span className="text-green-500 text-sm">OK</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          Add 15min break between sessions to reduce drop-off
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Weekly Schedule View
                  </h4>
                  <div className="space-y-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                      (day, i) => (
                        <div key={day} className="flex items-center gap-2">
                          <span className="w-10 text-xs text-gray-500 dark:text-gray-400">
                            {day}
                          </span>
                          <div className="flex-1 h-8 bg-white dark:bg-gray-800 rounded flex items-center px-2">
                            {i === 1 && (
                              <span className="text-xs text-[#b00b31] font-medium">
                                2:00 PM - Keynote
                              </span>
                            )}
                            {i === 1 && (
                              <span className="ml-auto text-xs text-gray-500">
                                3:30 PM - Workshop
                              </span>
                            )}
                            {i === 3 && (
                              <span className="text-xs text-blue-600 font-medium">
                                10:00 AM - Panel
                              </span>
                            )}
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                      Session Tools
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { icon: Mic, label: "Audio" },
                        { icon: Video, label: "Video" },
                        { icon: Monitor, label: "Screen" },
                        { icon: MessageSquare, label: "Q&A" },
                        { icon: HandMetal, label: "Reactions" },
                        { icon: Users, label: "Polls" },
                      ].map((tool, i) => {
                        const Icon = tool.icon;
                        return (
                          <button
                            key={i}
                            className="flex flex-col items-center gap-1 p-3 bg-white dark:bg-gray-800 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                          >
                            <Icon className="w-5 h-5 text-[#b00b31]" />
                            <span className="text-xs text-gray-600 dark:text-gray-400">
                              {tool.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <div className="flex gap-2">
            {tabs.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentSlide ? "bg-[#b00b31]" : "bg-gray-300 dark:bg-gray-600"
                }`}
              ></div>
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <motion.div variants={itemVariants} className="mt-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Product Demo Video
              </h3>
            </div>
            <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                {isVideoPlaying ? (
                  <div className="text-white text-center">
                    <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-sm opacity-70">Video playing...</p>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="w-20 h-20 rounded-full bg-[#b00b31] hover:bg-[#900a28] flex items-center justify-center transition-all hover:scale-110"
                  >
                    <Play className="w-8 h-8 text-white ml-1" />
                  </button>
                )}
              </div>
              {!isVideoPlaying && (
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-medium">
                    Watch how our platform helps you host successful virtual events
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: "Interactive Dashboard",
              description:
                "Real-time analytics and attendee tracking at your fingertips",
              icon: BarChart3,
            },
            {
              title: "Engaging Lobby",
              description:
                "Beautiful welcome screens that keep attendees connected",
              icon: Globe,
            },
            {
              title: "Smart Scheduling",
              description:
                "AI-powered scheduling that maximizes attendance",
              icon: Sparkles,
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="w-12 h-12 rounded-lg bg-[#b00b31]/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#b00b31]" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}

