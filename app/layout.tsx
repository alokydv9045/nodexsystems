import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { AlertBar } from "@/components/layout/AlertBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { QuoteModalProvider } from "@/components/providers/QuoteModalProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ScrollProgress } from "@/components/aceternity/ScrollProgress";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "NodeX Systems | AI-Powered School ERP, EdTech, Startup MVPs & IT Consulting",
    template: "%s | NodeX Systems",
  },
  description:
    "NodeX Systems Private Limited builds AI-powered School ERP systems, smart test & admission platforms, startup MVPs, modern e-commerce, AI assistants, and IT solution consulting.",
  keywords: [
    "NodeX Systems",
    "NodeX Systems Private Limited",
    "AI School ERP",
    "EdTech Software Development India",
    "Smart Test System",
    "School Admission Kiosk Software",
    "Startup MVP Development",
    "Next.js Development Company India",
    "MERN Stack Development Agency",
    "AI Assistant Development",
    "IT Solution Consulting",
    "Custom E-Commerce Development",
    "Software Company Bareilly",
  ],
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "technology",
  alternates: {
    canonical: "/",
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: "NodeX Systems — AI-Powered Software, EdTech & IT Consulting",
    description:
      "AI-powered School ERP, Smart Test & Admission Systems, Startup MVPs, E-Commerce, AI Assistants, and IT Solution Consulting.",
    images: [{ url: "/assets/og-image.jpg", width: 1200, height: 675, alt: "NodeX Systems Private Limited" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NodeX Systems — AI-Powered Software, EdTech & IT Consulting",
    description:
      "AI-powered School ERP, Smart Test & Admission Systems, Startup MVPs, E-Commerce, AI Assistants, and IT Solution Consulting.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-[#222222]">
        <MotionProvider>
          <ScrollProgress />
          <QuoteModalProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#222222] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <AlertBar />
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingWidgets />
            <CookieBanner />
          </QuoteModalProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
