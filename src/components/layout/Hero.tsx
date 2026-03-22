"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "@/components/auth/sign-out-button";
import {
  Calendar,
  Users,
  Video,
  TrendingUp,
  Globe,
  Sparkles,
} from "lucide-react";

interface SessionType {
  user?: {
    name?: string;
    email: string;
  };
}

export default function Hero() {
  const [userSession, setUserSession] = useState<SessionType | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let active = true;

    const fetchSession = async () => {
      try {
        const { data, error } = await authClient.getSession();
        if (!active) return;
        if (error) {
          console.error("Failed to fetch session:", error);
          return;
        }
        const supaUser = data.session?.user;
        setUserSession(
          supaUser
            ? {
                user: {
                  name: (supaUser.user_metadata?.full_name as string | undefined) || undefined,
                  email: supaUser.email || "",
                },
              }
            : null,
        );
      } catch (error) {
        console.error("Failed to fetch session:", error);
      }
    };

    fetchSession();
    const { data: listener } = authClient.onAuthStateChange(() => {
      fetchSession();
    });

    return () => {
      active = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  if (!mounted) return null;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const dashboardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 40 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const floatingVariants: Variants = {
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        repeatType: "loop" as const,
      },
    },
  };

  const cardVariants: Variants = {
    animate: (custom: number) => ({
      y: [0, -8, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        repeatType: "loop" as const,
        delay: custom * 0.3,
      },
    }),
  };

  const metrics = [
    { label: "Events Hosted", value: "50K+", icon: Calendar },
    { label: "AI Optimized", value: "100%", icon: Sparkles },
    { label: "Global Reach", value: "180+", icon: Globe },
    { label: "Uptime", value: "99.9%", icon: TrendingUp },
  ];

  return (
    <section className="relative min-h-screen bg-white dark:bg-slate-950 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#b00b31]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 lg:pb-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center"
        >
          {/* Left Content */}
          <motion.header
            variants={itemVariants}
            className="flex flex-col gap-8"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 w-fit"
            >
              <Sparkles className="w-4 h-4 text-[#b00b31]" />
              <span className="text-sm font-semibold text-[#b00b31] dark:text-pink-400">
                AI-Powered Event Management
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white">
                Host Smarter Virtual Events with AI
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-xl">
                Plan, manage, and scale webinars, conferences, and meetups using
                AI-powered scheduling and immersive virtual environments.
              </p>
            </motion.div>

            {/* Metrics */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {metrics.map((metric, index) => {
                const Icon = metric.icon;
                return (
                  <article
                    key={index}
                    className="flex items-start gap-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 p-4"
                  >
                    <Icon className="w-5 h-5 text-[#b00b31] flex-shrink-0 mt-1" />
                    <div className="min-w-0 flex-1">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {metric.value}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {metric.label}
                      </p>
                    </div>
                  </article>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {userSession?.user ? (
                <>
                  <Button
                    asChild
                    size="lg"
                    className="bg-[#b00b31] text-white hover:bg-[#900a28] font-semibold"
                  >
                    <Link href="/dashboard">Go to Dashboard</Link>
                  </Button>
                  <SignOutButton />
                </>
              ) : (
                <>
                  <Button
                    asChild
                    size="lg"
                    className="bg-[#b00b31] text-white hover:bg-[#900a28] font-semibold"
                  >
                    <Link href="/sign-up">Create Your Event</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="dark:border-gray-600 dark:hover:bg-gray-800"
                  >
                    <Link href="#demo" className="flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      See Demo
                    </Link>
                  </Button>
                </>
              )}
            </motion.div>
          </motion.header>

          {/* Right - Dashboard Visualization */}
          <motion.div
            variants={dashboardVariants}
            className="relative h-96 lg:h-full lg:min-h-screen flex items-center"
          >
            <div className="relative w-full h-full mx-auto lg:max-w-xl">
              {/* Main Dashboard Card */}
              <motion.article
                animate="animate"
                variants={floatingVariants}
                className="absolute inset-0 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-2xl p-6 overflow-hidden"
              >
                {/* Header */}
                <header className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      Event Dashboard
                    </h3>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                    </div>
                  </div>
                  <div className="h-12 bg-gradient-to-r from-[#b00b31]/10 to-blue-500/10 rounded-lg"></div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="rounded-lg bg-gray-50 dark:bg-gray-800 p-3">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Attendees
                    </p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      2,485
                    </p>
                  </div>
                  <div className="rounded-lg bg-gray-50 dark:bg-gray-800 p-3">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Check-in Rate
                    </p>
                    <p className="text-xl font-bold text-[#b00b31]">94%</p>
                  </div>
                </div>

                {/* Event List */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                    Upcoming Events
                  </p>
                  <div className="space-y-2">
                    {[
                      { title: "Tech Summit 2026", time: "Today, 2:00 PM" },
                      { title: "Product Launch", time: "Tomorrow, 10:00 AM" },
                      { title: "Q1 Webinar Series", time: "Mar 25, 3:00 PM" },
                    ].map((event, i) => (
                      <div
                        key={i}
                        className="flex justify-between items-center p-2 rounded bg-gray-50 dark:bg-gray-800"
                      >
                        <span className="text-xs font-medium text-gray-900 dark:text-white">
                          {event.title}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {event.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>

              {/* Floating Card 1 - Speaker Analytics */}
              <motion.article
                custom={1}
                animate="animate"
                variants={cardVariants}
                className="absolute -top-8 -right-8 w-56 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Users className="w-4 h-4 text-[#b00b31]" />
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Speaker Performance
                  </h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      Avg. Engagement
                    </span>
                    <span className="text-sm font-bold text-[#b00b31]">
                      87%
                    </span>
                  </div>
                  <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full w-[87%] bg-[#b00b31] rounded-full"></div>
                  </div>
                </div>
              </motion.article>

              {/* Floating Card 2 - AI Optimization */}
              <motion.article
                custom={2}
                animate="animate"
                variants={cardVariants}
                className="absolute top-1/2 -left-6 w-56 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Sparkles className="w-4 h-4 text-[#b00b31]" />
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    AI Scheduling
                  </h4>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <span className="text-xs font-bold text-green-600 dark:text-green-400">
                        OK
                      </span>
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      Optimal time slot selected
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#b00b31]">
                    Increased registration by 34%
                  </p>
                </div>
              </motion.article>

              {/* Floating Card 3 - Global Reach */}
              <motion.article
                custom={3}
                animate="animate"
                variants={cardVariants}
                className="absolute -bottom-6 right-4 w-56 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg p-4"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="w-4 h-4 text-[#b00b31]" />
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Global Attendees
                  </h4>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { region: "Americas", value: "34%" },
                    { region: "EMEA", value: "45%" },
                    { region: "APAC", value: "21%" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="rounded bg-gray-50 dark:bg-gray-800 p-2 text-center"
                    >
                      <p className="text-xs font-bold text-[#b00b31]">
                        {item.value}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {item.region}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.article>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}



