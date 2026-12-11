"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Download,
  Eye,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  Settings,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";
import { AdminOverviewTab } from "./AdminOverviewTab";
import { AdminSettingsTab } from "./AdminSettingsTab";
import { ApplicationDetailDrawer } from "./ApplicationDetailDrawer";
import { LeadDetailDrawer } from "./LeadDetailDrawer";
import {
  APP_STATUS_STYLES,
  LEAD_STATUS_STYLES,
  type AdminTab,
  type ApplicationStatus,
  type AppRow,
  type LeadRow,
  type LeadStatus,
  type SubRow,
  type SystemOverview,
} from "./types";

function downloadCsv(filename: string, headers: string[], rows: string[][]) {
  const csv = [
    headers.join(","),
    ...rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminConsole() {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [subs, setSubs] = useState<SubRow[]>([]);
  const [apps, setApps] = useState<AppRow[]>([]);
  const [overview, setOverview] = useState<SystemOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<AdminTab>("overview");

  // Search & filters
  const [search, setSearch] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState<LeadStatus | "all">("all");
  const [appStatusFilter, setAppStatusFilter] = useState<ApplicationStatus | "all">("all");
  const [subFilter, setSubFilter] = useState<"all" | "active" | "paused">("all");

  // Detail drawers
  const [selectedLead, setSelectedLead] = useState<LeadRow | null>(null);
  const [selectedApp, setSelectedApp] = useState<AppRow | null>(null);

  const fetchDashboardData = useCallback(async () => {
    const [lRes, sRes, aRes, oRes] = await Promise.all([
      fetch("/api/leads"),
      fetch("/api/newsletter"),
      fetch("/api/applications"),
      fetch("/api/admin/overview"),
    ]);
    if (lRes.status === 401) {
      router.push("/admin/login");
      return;
    }
    const [lData, sData, aData, oData] = await Promise.all([
      lRes.json(),
      sRes.json(),
      aRes.json(),
      oRes.json(),
    ]);
    if (lData.success) setLeads(lData.data || []);
    if (sData.success) setSubs(sData.data || []);
    if (aData.success) setApps(aData.data || []);
    if (oData.success) setOverview(oData.data || null);
  }, [router]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      await fetchDashboardData();
    } finally {
      setLoading(false);
    }
  }, [fetchDashboardData]);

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

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // Lead CRUD
  const handleUpdateLead = async (
    id: string,
    patch: { status?: LeadStatus; notes?: string }
  ): Promise<boolean> => {
    const res = await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      setLeads((prev) => prev.map((l) => (l.id === id ? data.data : l)));
      setSelectedLead((prev) => (prev?.id === id ? data.data : prev));
      toast.success("Lead updated.");
      return true;
    }
    toast.error(data?.message || "Could not update lead.");
    return false;
  };

  const handleDeleteLead = async (id: string): Promise<boolean> => {
    const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
      toast.success("Lead deleted.");
      return true;
    }
    toast.error("Could not delete lead.");
    return false;
  };

  // Application CRUD
  const handleUpdateApp = async (
    id: string,
    patch: { status?: ApplicationStatus; notes?: string }
  ): Promise<boolean> => {
    const res = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      setApps((prev) => prev.map((a) => (a.id === id ? data.data : a)));
      setSelectedApp((prev) => (prev?.id === id ? data.data : prev));
      toast.success("Application updated.");
      return true;
    }
    toast.error(data?.message || "Could not update application.");
    return false;
  };

  const handleDeleteApp = async (id: string): Promise<boolean> => {
    const res = await fetch(`/api/applications/${id}`, { method: "DELETE" });
    if (res.ok) {
      setApps((prev) => prev.filter((a) => a.id !== id));
      toast.success("Application deleted.");
      return true;
    }
    toast.error("Could not delete application.");
    return false;
  };

  // Newsletter CRUD
  const handleToggleSub = async (sub: SubRow) => {
    const res = await fetch(`/api/newsletter/${sub.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !sub.active }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      setSubs((prev) => prev.map((s) => (s.id === sub.id ? data.data : s)));
      toast.success(data.data.active ? "Subscriber activated." : "Subscriber paused.");
    } else {
      toast.error("Could not update subscriber.");
    }
  };

  const handleDeleteSub = async (id: string) => {
    const res = await fetch(`/api/newsletter/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSubs((prev) => prev.filter((s) => s.id !== id));
      toast.success("Subscriber removed.");
    } else {
      toast.error("Could not remove subscriber.");
    }
  };

  // Filtered lists
  const q = search.trim().toLowerCase();

  const filteredLeads = useMemo(
    () =>
      leads.filter((l) => {
        if (leadStatusFilter !== "all" && l.status !== leadStatusFilter) return false;
        if (!q) return true;
        return (
          l.name.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.service.toLowerCase().includes(q) ||
          (l.company || "").toLowerCase().includes(q)
        );
      }),
    [leads, leadStatusFilter, q]
  );

  const filteredApps = useMemo(
    () =>
      apps.filter((a) => {
        if (appStatusFilter !== "all" && (a.status || "new") !== appStatusFilter) {
          return false;
        }
        if (!q) return true;
        return (
          a.name.toLowerCase().includes(q) ||
          a.email.toLowerCase().includes(q) ||
          a.jobTitle.toLowerCase().includes(q)
        );
      }),
    [apps, appStatusFilter, q]
  );

  const filteredSubs = useMemo(
    () =>
      subs.filter((s) => {
        if (subFilter === "active" && !s.active) return false;
        if (subFilter === "paused" && s.active) return false;
        if (!q) return true;
        return s.email.toLowerCase().includes(q);
      }),
    [subs, subFilter, q]
  );

  const handleExportCurrent = () => {
    const today = new Date().toISOString().slice(0, 10);
    if (tab === "careers") {
      downloadCsv(
        `nodex-applications-${today}.csv`,
        ["Name", "Email", "Phone", "Role", "Status", "Portfolio", "Applied"],
        filteredApps.map((a) => [
          a.name,
          a.email,
          a.phone,
          a.jobTitle,
          a.status || "new",
          a.portfolioUrl || "",
          a.createdAt,
        ])
      );
      return;
    }
    if (tab === "newsletter") {
      downloadCsv(
        `nodex-subscribers-${today}.csv`,
        ["Email", "Active", "Subscribed"],
        filteredSubs.map((s) => [s.email, String(s.active), s.createdAt])
      );
      return;
    }
    downloadCsv(
      `nodex-leads-${today}.csv`,
      ["Name", "Email", "Phone", "Company", "Service", "Budget", "Source", "Status", "Created"],
      filteredLeads.map((l) => [
        l.name,
        l.email,
        l.phone || "",
        l.company || "",
        l.service,
        l.budget || "",
        l.source,
        l.status,
        l.createdAt,
      ])
    );
  };

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "leads", label: "Leads CRM", icon: Users, badge: leads.length },
    { id: "careers", label: "Applications", icon: Briefcase, badge: apps.length },
    { id: "newsletter", label: "Subscribers", icon: Mail, badge: subs.length },
    { id: "settings", label: "System", icon: Settings },
  ];

  return (
    <section className="min-h-[82vh] bg-zinc-50/80 py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* Sidebar */}
          <aside className="flex flex-col justify-between rounded-3xl bg-[#222222] p-5 text-white shadow-lg lg:min-h-[640px]">
            <div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#0099D6]">
                  nodexsystems.live/admin
                </p>
                <h1 className="mt-1 text-lg font-extrabold">Operations Console</h1>
                <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                  {overview?.adminEmail || "Administrator"}
                </p>
              </div>

              <nav className="mt-5 flex flex-row gap-1.5 overflow-x-auto lg:flex-col">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTab(item.id);
                        setSearch("");
                      }}
                      className={`flex shrink-0 items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                        active
                          ? "bg-[#E03A2F] text-white shadow-sm"
                          : "text-zinc-300 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      {item.badge !== undefined && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            active ? "bg-white/20 text-white" : "bg-white/10 text-zinc-300"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#E03A2F]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="min-w-0 space-y-5">
            {/* Top Bar */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200/70 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                {tab !== "overview" && tab !== "settings" ? (
                  <>
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type="search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder={`Search ${tab}...`}
                      className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 py-2 pl-9 pr-4 text-xs text-[#222222] outline-none focus:border-[#0099D6] focus:bg-white"
                    />
                  </>
                ) : (
                  <p className="text-xs font-bold text-[#222222]">
                    {tab === "overview"
                      ? "Live Pipeline & Operations Overview"
                      : "System Configuration & Health"}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={loadAll}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-bold text-[#222222] hover:bg-zinc-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </button>
                {tab !== "settings" && (
                  <button
                    type="button"
                    onClick={handleExportCurrent}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#222222] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0099D6]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center gap-2 rounded-2xl bg-white p-16 text-sm text-[#6B7280] shadow-sm ring-1 ring-zinc-200/70">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading NodeX Admin Console...
              </div>
            ) : tab === "overview" ? (
              <AdminOverviewTab
                leads={leads}
                subs={subs}
                apps={apps}
                onNavigate={setTab}
                onSelectLead={(lead) => setSelectedLead(lead)}
              />
            ) : tab === "settings" ? (
              <AdminSettingsTab overview={overview} />
            ) : tab === "leads" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(["all", "new", "contacted", "won", "lost"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setLeadStatusFilter(s)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                        leadStatusFilter === s
                          ? "bg-[#222222] text-white"
                          : "bg-white text-[#6B7280] ring-1 ring-zinc-200 hover:text-[#222222]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70">
                  {filteredLeads.length === 0 ? (
                    <p className="p-8 text-center text-xs text-[#6B7280]">
                      No matching leads found.
                    </p>
                  ) : (
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-zinc-100 bg-zinc-50 text-[#6B7280]">
                        <tr>
                          <th className="px-4 py-3 font-bold">Client</th>
                          <th className="px-4 py-3 font-bold">Service</th>
                          <th className="px-4 py-3 font-bold">Budget</th>
                          <th className="px-4 py-3 font-bold">Date</th>
                          <th className="px-4 py-3 font-bold">Status</th>
                          <th className="px-4 py-3 text-right font-bold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {filteredLeads.map((l) => (
                          <tr key={l.id} className="hover:bg-zinc-50/70">
                            <td className="px-4 py-3.5">
                              <p className="font-bold text-[#222222]">{l.name}</p>
                              <p className="text-[#6B7280]">{l.email}</p>
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[#222222]">
                              {l.service}
                            </td>
                            <td className="px-4 py-3.5 text-[#6B7280]">
                              {l.budget || "—"}
                            </td>
                            <td className="px-4 py-3.5 text-[#6B7280]">
                              {formatDate(l.createdAt)}
                            </td>
                            <td className="px-4 py-3.5">
                              <select
                                value={l.status}
                                onChange={(e) =>
                                  handleUpdateLead(l.id, {
                                    status: e.target.value as LeadStatus,
                                  })
                                }
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ring-1 ${LEAD_STATUS_STYLES[l.status]}`}
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="won">Won</option>
                                <option value="lost">Lost</option>
                              </select>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedLead(l)}
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 font-bold text-[#222222] hover:border-[#0099D6] hover:text-[#0099D6]"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ) : tab === "careers" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(["all", "new", "reviewing", "shortlisted", "rejected"] as const).map(
                    (s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setAppStatusFilter(s)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                          appStatusFilter === s
                            ? "bg-[#222222] text-white"
                            : "bg-white text-[#6B7280] ring-1 ring-zinc-200 hover:text-[#222222]"
                        }`}
                      >
                        {s}
                      </button>
                    )
                  )}
                </div>

                <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70">
                  {filteredApps.length === 0 ? (
                    <p className="p-8 text-center text-xs text-[#6B7280]">
                      No matching job applications found.
                    </p>
                  ) : (
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-zinc-100 bg-zinc-50 text-[#6B7280]">
                        <tr>
                          <th className="px-4 py-3 font-bold">Candidate</th>
                          <th className="px-4 py-3 font-bold">Role</th>
                          <th className="px-4 py-3 font-bold">Applied</th>
                          <th className="px-4 py-3 font-bold">Stage</th>
                          <th className="px-4 py-3 text-right font-bold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {filteredApps.map((a) => (
                          <tr key={a.id} className="hover:bg-zinc-50/70">
                            <td className="px-4 py-3.5">
                              <p className="font-bold text-[#222222]">{a.name}</p>
                              <p className="text-[#6B7280]">{a.email}</p>
                            </td>
                            <td className="px-4 py-3.5 font-semibold text-[#222222]">
                              {a.jobTitle}
                            </td>
                            <td className="px-4 py-3.5 text-[#6B7280]">
                              {formatDate(a.createdAt)}
                            </td>
                            <td className="px-4 py-3.5">
                              <select
                                value={a.status || "new"}
                                onChange={(e) =>
                                  handleUpdateApp(a.id, {
                                    status: e.target.value as ApplicationStatus,
                                  })
                                }
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ring-1 ${APP_STATUS_STYLES[a.status || "new"]}`}
                              >
                                <option value="new">New</option>
                                <option value="reviewing">Reviewing</option>
                                <option value="shortlisted">Shortlisted</option>
                                <option value="rejected">Rejected</option>
                              </select>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedApp(a)}
                                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 font-bold text-[#222222] hover:border-[#0099D6] hover:text-[#0099D6]"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                Inspect
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(["all", "active", "paused"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSubFilter(s)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize transition ${
                        subFilter === s
                          ? "bg-[#222222] text-white"
                          : "bg-white text-[#6B7280] ring-1 ring-zinc-200 hover:text-[#222222]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70">
                  {filteredSubs.length === 0 ? (
                    <p className="p-8 text-center text-xs text-[#6B7280]">
                      No matching subscribers found.
                    </p>
                  ) : (
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-zinc-100 bg-zinc-50 text-[#6B7280]">
                        <tr>
                          <th className="px-4 py-3 font-bold">Email</th>
                          <th className="px-4 py-3 font-bold">Subscribed</th>
                          <th className="px-4 py-3 font-bold">Status</th>
                          <th className="px-4 py-3 text-right font-bold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        {filteredSubs.map((s) => (
                          <tr key={s.id} className="hover:bg-zinc-50/70">
                            <td className="px-4 py-3.5 font-semibold text-[#222222]">
                              {s.email}
                            </td>
                            <td className="px-4 py-3.5 text-[#6B7280]">
                              {formatDate(s.createdAt)}
                            </td>
                            <td className="px-4 py-3.5">
                              <button
                                type="button"
                                onClick={() => handleToggleSub(s)}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${
                                  s.active
                                    ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                                    : "bg-zinc-100 text-zinc-600 ring-zinc-200"
                                }`}
                              >
                                {s.active ? "Active" : "Paused"}
                              </button>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteSub(s.id)}
                                aria-label={`Remove ${s.email}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 font-bold text-[#E03A2F] hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedLead && (
        <LeadDetailDrawer
          key={selectedLead.id}
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdate={handleUpdateLead}
          onDelete={handleDeleteLead}
        />
      )}

      {selectedApp && (
        <ApplicationDetailDrawer
          key={selectedApp.id}
          application={selectedApp}
          onClose={() => setSelectedApp(null)}
          onUpdate={handleUpdateApp}
          onDelete={handleDeleteApp}
        />
      )}
    </section>
  );
}
