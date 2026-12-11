"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Loader2, LogOut, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackIcon } from "@/components/ui/PackIcon";
import { formatDate } from "@/lib/utils";

export interface LeadRow {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  budget?: string;
  source: string;
  status: "new" | "contacted" | "won" | "lost";
  createdAt: string;
}

export interface SubRow {
  id: string;
  email: string;
  createdAt: string;
}

export interface AppRow {
  id: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export function AdminConsole() {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [subs, setSubs] = useState<SubRow[]>([]);
  const [apps, setApps] = useState<AppRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"leads" | "newsletter" | "careers">("leads");

  const fetchDashboardData = useCallback(async () => {
    const [lRes, sRes, aRes] = await Promise.all([
      fetch("/api/leads"),
      fetch("/api/newsletter"),
      fetch("/api/applications"),
    ]);
    if (lRes.status === 401) {
      const isAdminSubdomain =
        typeof window !== "undefined" &&
        window.location.hostname.startsWith("admin.");
      router.push(isAdminSubdomain ? "/login" : "/admin/login");
      return;
    }
    const [lData, sData, aData] = await Promise.all([
      lRes.json(),
      sRes.json(),
      aRes.json(),
    ]);
    if (lData.success) setLeads(lData.data || []);
    if (sData.success) setSubs(sData.data || []);
    if (aData.success) setApps(aData.data || []);
  }, [router]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      await fetchDashboardData();
    } finally {
      setLoading(false);
    }
  }, [fetchDashboardData]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    const isAdminSubdomain =
      typeof window !== "undefined" &&
      window.location.hostname.startsWith("admin.");
    router.push(isAdminSubdomain ? "/login" : "/admin/login");
    router.refresh();
  };

  useEffect(() => {
    let active = true;
    void Promise.resolve()
      .then(() => fetchDashboardData())
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchDashboardData]);

  const updateStatus = async (id: string, status: LeadRow["status"]) => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
      toast.success(`Lead marked as "${status}"`);
    } else {
      toast.error("Could not update lead status.");
    }
  };

  const exportCsv = () => {
    const headers = ["Name", "Email", "Phone", "Service", "Budget", "Source", "Status", "Created"];
    const rows = leads.map((l) =>
      [l.name, l.email, l.phone || "", l.service, l.budget || "", l.source, l.status, l.createdAt]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nodex-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="bg-zinc-50/70 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            title="NodeX Operations Console"
            subtitle="Manage incoming project leads, newsletter subscribers, and career applications."
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-[#222222] hover:bg-zinc-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#222222] px-4 py-2 text-xs font-bold text-white hover:bg-[#E03A2F]"
            >
              <Download className="h-3.5 w-3.5" />
              Export Leads CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-[#E03A2F] hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200/70">
            <div>
              <p className="text-xs font-semibold text-[#6B7280]">Total Leads</p>
              <p className="mt-1 text-3xl font-extrabold text-[#222222]">{leads.length}</p>
            </div>
            <PackIcon name="users" size={40} variant="tile" className="rounded-xl" />
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200/70">
            <div>
              <p className="text-xs font-semibold text-[#6B7280]">Newsletter Subscribers</p>
              <p className="mt-1 text-3xl font-extrabold text-[#0099D6]">{subs.length}</p>
            </div>
            <PackIcon name="mail" size={40} variant="tile" className="rounded-xl" />
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200/70">
            <div>
              <p className="text-xs font-semibold text-[#6B7280]">Job Applications</p>
              <p className="mt-1 text-3xl font-extrabold text-[#E03A2F]">{apps.length}</p>
            </div>
            <PackIcon name="careers" size={40} variant="tile" className="rounded-xl" />
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(
            [
              { id: "leads", label: `Leads (${leads.length})` },
              { id: "newsletter", label: `Newsletter (${subs.length})` },
              { id: "careers", label: `Applications (${apps.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === t.id
                  ? "bg-[#222222] text-white"
                  : "bg-white text-[#6B7280] ring-1 ring-zinc-200 hover:text-[#222222]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Table Container */}
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70">
          {loading ? (
            <div className="flex items-center justify-center gap-2 p-12 text-sm text-[#6B7280]">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading records...
            </div>
          ) : tab === "leads" ? (
            leads.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#6B7280]">
                No leads yet. Submit the Quote Modal or Estimate Wizard to see live records here.
              </p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-100 bg-zinc-50 text-[#6B7280]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Client</th>
                    <th className="px-4 py-3 font-bold">Service</th>
                    <th className="px-4 py-3 font-bold">Budget</th>
                    <th className="px-4 py-3 font-bold">Source</th>
                    <th className="px-4 py-3 font-bold">Date</th>
                    <th className="px-4 py-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {leads.map((l) => (
                    <tr key={l.id} className="hover:bg-zinc-50/70">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-[#222222]">{l.name}</p>
                        <p className="text-[#6B7280]">{l.email}</p>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#222222]">{l.service}</td>
                      <td className="px-4 py-3.5 text-[#6B7280]">{l.budget || "—"}</td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-semibold text-[#222222]">
                          {l.source}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[#6B7280]">{formatDate(l.createdAt)}</td>
                      <td className="px-4 py-3.5">
                        <select
                          value={l.status}
                          onChange={(e) =>
                            updateStatus(l.id, e.target.value as LeadRow["status"])
                          }
                          className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#222222]"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="won">Won</option>
                          <option value="lost">Lost</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : tab === "newsletter" ? (
            subs.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#6B7280]">No subscribers yet.</p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-zinc-100 bg-zinc-50 text-[#6B7280]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Email</th>
                    <th className="px-4 py-3 font-bold">Subscribed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {subs.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-semibold text-[#222222]">{s.email}</td>
                      <td className="px-4 py-3 text-[#6B7280]">{formatDate(s.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )
          ) : apps.length === 0 ? (
            <p className="p-8 text-center text-sm text-[#6B7280]">No job applications yet.</p>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-100 bg-zinc-50 text-[#6B7280]">
                <tr>
                  <th className="px-4 py-3 font-bold">Candidate</th>
                  <th className="px-4 py-3 font-bold">Role</th>
                  <th className="px-4 py-3 font-bold">Phone</th>
                  <th className="px-4 py-3 font-bold">Applied</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {apps.map((a) => (
                  <tr key={a.id}>
                    <td className="px-4 py-3">
                      <p className="font-bold text-[#222222]">{a.name}</p>
                      <p className="text-[#6B7280]">{a.email}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#222222]">{a.jobTitle}</td>
                    <td className="px-4 py-3 text-[#6B7280]">{a.phone}</td>
                    <td className="px-4 py-3 text-[#6B7280]">{formatDate(a.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
