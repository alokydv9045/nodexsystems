import type { Metadata } from "next";
import { AdminConsole } from "@/features/admin/AdminConsole";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Console",
  description: "NodeX Systems internal administration console.",
  path: "/admin",
  noIndex: true,
});

export default function AdminDashboardPage() {
  return <AdminConsole />;
}
