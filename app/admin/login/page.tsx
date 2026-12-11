import type { Metadata } from "next";
import { AdminLoginForm } from "@/features/admin/AdminLoginForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Admin Login",
  description: "NodeX Systems internal administration sign-in.",
  path: "/admin/login",
  noIndex: true,
});

export default function AdminLoginPage() {
  return <AdminLoginForm />;
}
