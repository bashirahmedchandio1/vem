import Link from "next/link";
import { ArrowLeft, LayoutDashboard, Home, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-gradient-to-br from-white via-gray-50 to-[#b00b31]/5 px-6 py-16">
      <div className="w-full max-w-3xl space-y-8">
        <div className="text-center">
          <Badge className="bg-[#b00b31]/10 text-[#b00b31]">404</Badge>
          <h1 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">
            We could not find that page
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            The link might be broken, or the page has moved. Use the shortcuts
            below to get back on track.
          </p>
        </div>

        <Card className="border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Quick paths</CardTitle>
            <CardDescription>
              Jump back into your workspace or return to the marketing site.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <LayoutDashboard className="h-4 w-4 text-[#b00b31]" />
                Dashboard home
              </div>
              <p className="mt-2 text-sm text-gray-600">
                See your event metrics, latest activity, and announcements.
              </p>
              <Button
                asChild
                className="mt-4 w-full bg-[#b00b31] text-white hover:bg-[#900a28]"
              >
                <Link href="/dashboard">
                  <ArrowLeft />
                  Back to dashboard
                </Link>
              </Button>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <Home className="h-4 w-4 text-[#b00b31]" />
                Marketing site
              </div>
              <p className="mt-2 text-sm text-gray-600">
                Explore product details, pricing, and success stories.
              </p>
              <Button asChild variant="outline" className="mt-4 w-full">
                <Link href="/">
                  <Home />
                  Go to homepage
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-gray-200 bg-white/70 p-4 text-center text-sm text-gray-600">
          <Search className="h-4 w-4 text-[#b00b31]" />
          <span>
            Looking for a specific event? Try the search inside your dashboard.
          </span>
        </div>
      </div>
    </main>
  );
}
