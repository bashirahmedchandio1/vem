import type { Metadata } from "next";

import Hero from "@/components/layout/Hero";
import SocialProof from "@/components/layout/SocialProof";
import Problems from "@/components/layout/Problems";
import Solution from "@/components/layout/Solution";
import CoreFeatures from "@/components/layout/CoreFeatures";
import ProductDemo from "@/components/layout/ProductDemo";
import HowItWorks from "@/components/layout/HowItWorks";
import UseCases from "@/components/layout/UseCases";
import Testimonials from "@/components/layout/Testimonials";
import Pricing from "@/components/layout/Pricing";
import FAQ from "@/components/layout/FAQ";
import FinalCall from "@/components/layout/FinalCall";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://virtualevent.example.com";

export const metadata: Metadata = {
  title: "Virtual Event Management",
  description:
    "Plan, promote, and run virtual events with speakers, sessions, and analytics.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Virtual Event Management",
    description:
      "Plan, promote, and run virtual events with speakers, sessions, and analytics.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virtual Event Management",
    description:
      "Plan, promote, and run virtual events with speakers, sessions, and analytics.",
  },
};

export default async function Homepage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Virtual Event Management",
        url: siteUrl,
      },
      {
        "@type": "WebSite",
        name: "Virtual Event Management",
        url: siteUrl,
      },
    ],
  };

  const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <main className="flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
      />
      <Hero />
      <SocialProof />
      <Problems />
      <Solution />
      <CoreFeatures />
      <ProductDemo />
      <HowItWorks />
      <UseCases />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCall />
    </main>
  );
}
