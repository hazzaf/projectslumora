import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import BackgroundLogo from "@/components/ui/BackgroundLogo";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumora.app"),

  title: {
    default: "LUMORA",
    template: "%s | LUMORA",
  },

  description:
    "Discover AI Tools, Digital Opportunities, Remote Jobs and Premium Resources from one platform.",

  keywords: [
    "AI",
    "AI Tools",
    "Remote Jobs",
    "Opportunities",
    "Freelancing",
    "Affiliate",
    "CPA",
    "Digital Business",
    "LUMORA",
  ],

  authors: [
    {
      name: "LUMORA",
    },
  ],

  creator: "LUMORA",

  openGraph: {
    title: "LUMORA",
    description:
      "The International Platform for Digital Opportunities.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col transition-colors duration-200">
        <Navbar />

        <main className="relative flex-1 overflow-hidden">
          <BackgroundLogo />
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
