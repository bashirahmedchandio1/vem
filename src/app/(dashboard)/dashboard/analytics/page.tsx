import type { Metadata } from "next";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  MousePointerClick,
  Percent,
  SignalHigh,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Analytics",
  description: "Track registration momentum and engagement across events.",
  alternates: { canonical: "/dashboard/analytics" },
};

const kpis = [
  {
    title: "Total registrations",
    value: "42,840",
    change: "+8.2%",
    icon: Users,
  },
  {
    title: "Live attendance rate",
    value: "63%",
    change: "+3.4%",
    icon: SignalHigh,
  },
  {
    title: "Engagement score",
    value: "74",
    change: "+6 pts",
    icon: BarChart3,
  },
  {
    title: "Conversion rate",
    value: "4.9%",
    change: "+0.6%",
    icon: Percent,
  },
];

const funnels = [
  {
    stage: "Landing page views",
    value: "128,420",
    change: "+12%",
  },
  {
    stage: "Registrations started",
    value: "32,840",
    change: "+6%",
  },
  {
    stage: "Registrations completed",
    value: "26,940",
    change: "+8%",
  },
  {
    stage: "Attendees checked in",
    value: "16,930",
    change: "+5%",
  },
];

const topEvents = [
  {
    name: "Global Innovation Summit",
    date: "Jun 24, 2026",
    registrations: "8,420",
    attendance: "71%",
    engagement: "82",
  },
  {
    name: "Product Leaders Live",
    date: "May 02, 2026",
    registrations: "5,880",
    attendance: "66%",
    engagement: "74",
  },
  {
    name: "Cloud Week 2026",
    date: "May 22, 2026",
    registrations: "7,120",
    attendance: "59%",
    engagement: "69",
  },
  {
    name: "Startup Demo Day",
    date: "Jun 05, 2026",
    registrations: "4,210",
    attendance: "62%",
    engagement: "73",
  },
];

const insights = [
  {
    title: "High-intent traffic surge",
    description: "Paid social campaigns drove 2.4x more registrations this week.",
    badge: "Campaigns",
  },
  {
    title: "Session engagement lift",
    description: "Interactive Q&A slots raised average engagement by 18%.",
    badge: "Content",
  },
  {
    title: "APAC attendance gap",
    description: "Attendance in APAC is down 6% compared to last month.",
    badge: "Regions",
  },
];

export default function AnalyticsPage() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-[#b00b31]">Analytics</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              Performance overview
            </h1>
            <p className="text-sm text-gray-600">
              Track registration momentum and audience engagement across events.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="bg-emerald-100 text-emerald-700">
              Live reporting
            </Badge>
            <Button variant="outline">Export report</Button>
            <Button className="bg-[#b00b31] text-white hover:bg-[#900a28]">
              Share dashboard
            </Button>
          </div>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="border-gray-200">
              <CardHeader className="flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {kpi.title}
                </CardTitle>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b00b31]/10 text-[#b00b31]">
                  <Icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold text-gray-900">
                  {kpi.value}
                </div>
                <p className="text-xs text-gray-500">{kpi.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Registration funnel</CardTitle>
            <CardDescription>
              See how prospective attendees move through the pipeline.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            {funnels.map((item) => (
              <div
                key={item.stage}
                className="rounded-xl border border-gray-200 bg-white p-4"
              >
                <div className="flex items-center justify-between text-sm font-semibold text-gray-900">
                  <span>{item.stage}</span>
                  <Badge className="bg-blue-100 text-blue-700">
                    {item.change}
                  </Badge>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-2xl font-semibold text-gray-900">
                    {item.value}
                  </span>
                  <div className="h-2 w-32 rounded-full bg-gray-100">
                    <div className="h-2 rounded-full bg-[#b00b31]" />
                  </div>
                </div>
              </div>
            ))}
            <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
              Connect your marketing channels to measure campaign ROI and traffic sources.
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Audience insights</CardTitle>
            <CardDescription>
              Signals that need your attention this week.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            {insights.map((insight) => (
              <div key={insight.title} className="space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold text-gray-900">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#b00b31]" />
                    {insight.title}
                  </span>
                  <Badge className="bg-gray-100 text-gray-600">
                    {insight.badge}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">{insight.description}</p>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Review insights
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Top performing events</CardTitle>
            <CardDescription>
              Compare attendance and engagement across your key events.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Registrations</TableHead>
                  <TableHead>Attendance</TableHead>
                  <TableHead>Engagement</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topEvents.map((event) => (
                  <TableRow key={event.name}>
                    <TableCell className="font-medium text-gray-900">
                      {event.name}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {event.date}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {event.registrations}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-emerald-100 text-emerald-700">
                        {event.attendance}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {event.engagement}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardHeader>
            <CardTitle>Highlights</CardTitle>
            <CardDescription>
              Actionable changes to improve conversion.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <MousePointerClick className="h-4 w-4 text-[#b00b31]" />
                CTA performance
              </div>
              <p className="mt-2 text-sm text-gray-600">
                &quot;Get ticket&quot; buttons generate 38% more conversions than &quot;Register now&quot;.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <CalendarDays className="h-4 w-4 text-[#b00b31]" />
                Best-performing schedule
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Sessions starting between 10:00-11:30 AM drive the highest retention.
              </p>
            </div>
            <Button className="w-full bg-[#b00b31] text-white hover:bg-[#900a28]">
              View full analytics
              <ArrowUpRight />
            </Button>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

