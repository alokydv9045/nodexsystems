import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio — Shipped Web, Mobile, EdTech & AI Projects",
  description:
    "Explore live software platforms built by NodeX Systems: Shivani Clinic Portal, QR Verification Suite, G.D. Goenka Admission Kiosk, FloodLens AI, and AI Interview Assistant.",
  path: "/portfolio",
  keywords: [
    "NodeX Systems Portfolio",
    "EdTech Projects India",
    "AI Software Case Studies",
    "Next.js Portfolio",
  ],
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
