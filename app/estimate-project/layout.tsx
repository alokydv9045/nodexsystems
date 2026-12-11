import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Estimate Your Project — 48-Hour Scope & Pricing Proposal",
  description:
    "Answer 4 quick steps to receive a custom architecture, timeline, and budget estimate for your AI School ERP, EdTech portal, startup MVP, or e-commerce platform.",
  path: "/estimate-project",
  keywords: [
    "Software Project Cost Estimator",
    "MVP Cost Estimate India",
    "School ERP Quote",
    "NodeX Systems Proposal",
  ],
});

export default function EstimateProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
