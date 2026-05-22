import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Script from "next/script";

export const metadata: Metadata = {
  title: "AiM Business Solutions & Consulting | AI-Powered Business Systems",
  description:
    "We help businesses automate operations, scale intelligently, and unlock growth through AI-powered systems, automation, and consulting. Book a strategy consultation today.",
  keywords: [
    "AI consulting",
    "business automation",
    "AI voice systems",
    "workflow automation",
    "AI business solutions",
    "digital transformation",
  ],
  openGraph: {
    title: "AiM Business Solutions & Consulting",
    description:
      "AI-Powered Business Systems for the Future of Growth. Transform your operations with intelligent automation and AI consulting.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AiM Business Solutions & Consulting",
    description: "AI-Powered Business Systems for the Future of Growth.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/icon-192.svg",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-navy text-[#F0F4FF] overflow-x-hidden antialiased">
        <Navbar />
        <main>{children}</main>
        <Script
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6a0fde47294a01e42fc5ba88"
          data-source="WEB_USER"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
