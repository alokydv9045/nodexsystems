import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers — Join NodeX Systems Engineering Team",
  description:
    "Apply for Full-Stack MERN / Next.js, React Native / Flutter, UI/UX Designer, and AI Engineering roles at NodeX Systems Private Limited.",
  path: "/careers",
  keywords: [
    "NodeX Systems Careers",
    "Next.js Developer Jobs India",
    "MERN Stack Jobs Bareilly",
    "Software Engineer Hiring",
  ],
});

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
