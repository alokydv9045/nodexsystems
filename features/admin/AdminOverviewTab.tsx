"use client";

import { ArrowUpRight, Briefcase, CheckCircle2, Mail, TrendingUp, Users } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { AdminTab, AppRow, LeadRow, SubRow } from "./types";

interface AdminOverviewTabProps {
  leads: LeadRow[];
  subs: SubRow[];
  apps: AppRow[];
  onNavigate: (tab: AdminTab) => void;
  onSelectLead: (lead: LeadRow) => void;
}

export function AdminOverviewTab({
  leads,
  subs,
  apps,
  onNavigate,
  onSelectLead,
}: AdminOverviewTabProps) {
  const newLeads = leads.filter((l) => l.status === "new").length;
  const contactedLeads = leads.filter((l) => l.status === "contacted").length;
  const wonLeads = leads.filter((l) => l.status === "won").length;
  const lostLeads = leads.filter((l) => l.status === "lost").length;
  const conversionRate =
    leads.length > 0 ? Math.round((wonLeads / leads.length) * 100) : 0;

  const activeSubs = subs.filter((s) => s.active !== false).length;
  const shortlistedApps = apps.filter((a) => a.status === "shortlisted").length;

  // Group leads by service (top 5)
  const serviceCounts = Object.entries(
    leads.reduce<Record<string, number>>((acc, l) => {
      acc[l.service] = (acc[l.service] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const pipelineRows = [
    { label: "New", count: newLeads, color: "bg-[#0099D6]" },
    { label: "Contacted", count: contactedLeads, color: "bg-[#F4B400]" },
    { label: "Won", count: wonLeads, color: "bg-emerald-500" },
    { label: "Lost", count: lostLeads, color: "bg-zinc-400" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate("leads")}
          className="group rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-zinc-200/70 transition hover:ring-[#0099D6]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Total Leads</span>
            <Users className="h-4 w-4 text-[#0099D6]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#222222]">{leads.length}</p>
          <p className="mt-1 text-[11px] font-semibold text-[#0099D6]">
            {newLeads} new awaiting reply
          </p>
        </button>

        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200/70">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Win Rate</span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#222222]">{conversionRate}%</p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-600">
            {wonLeads} deals won
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("careers")}
          className="group rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-zinc-200/70 transition hover:ring-[#E03A2F]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Job Applications</span>
            <Briefcase className="h-4 w-4 text-[#E03A2F]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#222222]">{apps.length}</p>
          <p className="mt-1 text-[11px] font-semibold text-[#E03A2F]">
            {shortlistedApps} shortlisted
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("newsletter")}
          className="group rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-zinc-200/70 transition hover:ring-[#F4B400]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#6B7280]">Subscribers</span>
            <Mail className="h-4 w-4 text-[#F4B400]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#222222]">{activeSubs}</p>
          <p className="mt-1 text-[11px] font-semibold text-[#6B7280]">
            {subs.length} total contacts
          </p>
        </button>
      </div>

      {/* Pipeline & Top Services */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
          <h3 className="text-sm font-extrabold text-[#222222]">Lead Pipeline Breakdown</h3>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            Distribution across sales stages
          </p>
          <div className="mt-5 space-y-3.5">
            {pipelineRows.map((row) => {
              const pct = leads.length > 0 ? Math.round((row.count / leads.length) * 100) : 0;
              return (
                <div key={row.label}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#222222]">{row.label}</span>
                    <span className="text-[#6B7280]">
                      {row.count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-zinc-100">
                    <div
                      className={`h-full rounded-full transition-all ${row.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
          <h3 className="text-sm font-extrabold text-[#222222]">Top Requested Services</h3>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            Most inquired solutions from website forms
          </p>
          {serviceCounts.length === 0 ? (
            <p className="mt-6 text-xs text-[#6B7280]">No lead data yet.</p>
          ) : (
            <div className="mt-5 space-y-3">
              {serviceCounts.map(([service, count]) => (
                <div
                  key={service}
                  className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold text-[#222222]">{service}</span>
                  <span className="rounded-full bg-[#222222] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Leads */}
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-[#222222]">Recent Inquiries</h3>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Click any inquiry to open the full CRM drawer
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("leads")}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0099D6] hover:underline"
          >
            View all leads
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {leads.length === 0 ? (
          <div className="mt-6 flex items-center gap-2 text-xs text-[#6B7280]">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            All caught up — no incoming leads yet.
          </div>
        ) : (
          <div className="mt-4 divide-y divide-zinc-100">
            {leads.slice(0, 5).map((lead) => (
              <button
                key={lead.id}
                type="button"
                onClick={() => onSelectLead(lead)}
                className="flex w-full items-center justify-between gap-4 py-3 text-left transition hover:bg-zinc-50/80"
              >
                <div>
                  <p className="text-xs font-bold text-[#222222]">{lead.name}</p>
                  <p className="text-[11px] text-[#6B7280]">
                    {lead.service} · {lead.email}
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-bold capitalize text-[#222222]">
                    {lead.status}
                  </span>
                  <p className="mt-0.5 text-[11px] text-[#6B7280]">
                    {formatDate(lead.createdAt)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
