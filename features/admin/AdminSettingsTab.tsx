"use client";

import { CheckCircle2, Database, ExternalLink, Globe, Mail, ShieldCheck, XCircle } from "lucide-react";
import type { SystemOverview } from "./types";

interface AdminSettingsTabProps {
  overview: SystemOverview | null;
}

export function AdminSettingsTab({ overview }: AdminSettingsTabProps) {
  const quickLinks = [
    { label: "Live Homepage", href: "/" },
    { label: "Contact Page", href: "/contact" },
    { label: "Project Estimator", href: "/estimate-project" },
    { label: "Careers Portal", href: "/careers" },
    { label: "XML Sitemap", href: "/sitemap.xml" },
    { label: "RSS Feed", href: "/rss.xml" },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
        <h3 className="text-sm font-extrabold text-[#222222]">
          Environment & Infrastructure
        </h3>
        <p className="mt-0.5 text-xs text-[#6B7280]">
          Live runtime configuration for nodexsystems.live/admin
        </p>

        <div className="mt-5 space-y-3 text-xs">
          <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 px-4 py-3">
            <span className="flex items-center gap-2 font-semibold text-[#222222]">
              <Globe className="h-4 w-4 text-[#0099D6]" />
              Primary Site URL
            </span>
            <span className="font-bold text-[#222222]">
              {overview?.siteUrl || "https://www.nodexsystems.live"}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 px-4 py-3">
            <span className="flex items-center gap-2 font-semibold text-[#222222]">
              <ShieldCheck className="h-4 w-4 text-[#E03A2F]" />
              Signed-in Admin
            </span>
            <span className="font-bold text-[#222222]">
              {overview?.adminEmail || "Authenticated"}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 px-4 py-3">
            <span className="flex items-center gap-2 font-semibold text-[#222222]">
              <Database className="h-4 w-4 text-[#F4B400]" />
              Storage Backend
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                overview?.storageMode === "mongodb"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {overview?.storageMode === "mongodb" ? "MongoDB Connected" : "Local JSON (.data)"}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 px-4 py-3">
            <span className="flex items-center gap-2 font-semibold text-[#222222]">
              <Mail className="h-4 w-4 text-[#0099D6]" />
              SMTP Lead Notifications
            </span>
            {overview?.smtpConfigured ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Configured
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 font-semibold text-[#6B7280]">
                <XCircle className="h-3.5 w-3.5" />
                Not configured (optional)
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
        <h3 className="text-sm font-extrabold text-[#222222]">Quick Site Links</h3>
        <p className="mt-0.5 text-xs text-[#6B7280]">
          Verify public endpoints and lead-capture funnels
        </p>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {quickLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-xs font-bold text-[#222222] transition hover:border-[#0099D6] hover:text-[#0099D6]"
            >
              {item.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
