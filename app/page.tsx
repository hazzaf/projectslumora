import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import PlatformSections from "@/components/home/PlatformSections";
import BlogSection from "@/components/home/BlogSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import LumoraChatPanel from "@/components/ui/LumoraChatPanel";
import GatewaySection from "@/components/home/GatewaySection";

export const metadata: Metadata = {
  title: "LUMORA | Discover AI Tools, Opportunities and Premium Resources",
  description:
    "LUMORA is a premium platform for AI tools, remote jobs, freelancing opportunities, learning resources and digital growth.",
  alternates: {
    canonical: "https://lumora.app",
  },
  openGraph: {
    title: "LUMORA | Discover AI Tools, Opportunities and Premium Resources",
    description:
      "Discover curated AI tools, remote opportunities and premium education in one elegant platform.",
    url: "https://lumora.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMORA | Discover AI Tools, Opportunities and Premium Resources",
    description:
      "Discover curated AI tools, remote opportunities and premium education in one elegant platform.",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <GatewaySection />
      <LumoraChatPanel />
      <PlatformSections />
      <BlogSection />
    </>
  );
}