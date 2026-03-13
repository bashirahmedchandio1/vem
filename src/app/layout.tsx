import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Providers } from "@/app/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://virtualevent.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Virtual Event Management",
    template: "%s | Virtual Event Management",
  },
  description:
    "Plan, promote, and run virtual events with speakers, sessions, and analytics.",
  keywords: [
    "virtual events",
    "event management",
    "webinars",
    "online conferences",
    "speaker management",
    "event analytics",
  ],
  authors: [{ name: "Virtual Event Management Team", url: siteUrl }],
  creator: "Virtual Event Management",
  publisher: "Virtual Event Management",
  applicationName: "Virtual Event Management",
  openGraph: {
    title: "Virtual Event Management",
    description:
      "Plan, promote, and run virtual events with speakers, sessions, and analytics.",
    url: "/",
    siteName: "Virtual Event Management",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virtual Event Management",
    description:
      "Plan, promote, and run virtual events with speakers, sessions, and analytics.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
