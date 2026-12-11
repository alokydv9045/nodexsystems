export type LeadStatus = "new" | "contacted" | "won" | "lost";
export type ApplicationStatus = "new" | "reviewing" | "shortlisted" | "rejected";
export type AdminTab = "overview" | "leads" | "careers" | "newsletter" | "settings";

export interface LeadRow {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  source: string;
  status: LeadStatus;
  notes?: string;
  createdAt: string;
}

export interface SubRow {
  id: string;
  email: string;
  active: boolean;
  createdAt: string;
}

export interface AppRow {
  id: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  message: string;
  status: ApplicationStatus;
  notes?: string;
  createdAt: string;
}

export interface SystemOverview {
  adminEmail: string;
  siteUrl: string;
  domain: string;
  storageMode: "mongodb" | "local-json";
  smtpConfigured: boolean;
  nodeEnv: string;
}

export const LEAD_STATUS_STYLES: Record<LeadStatus, string> = {
  new: "bg-blue-50 text-[#0099D6] ring-blue-200",
  contacted: "bg-amber-50 text-amber-700 ring-amber-200",
  won: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  lost: "bg-zinc-100 text-zinc-600 ring-zinc-200",
};

export const APP_STATUS_STYLES: Record<ApplicationStatus, string> = {
  new: "bg-blue-50 text-[#0099D6] ring-blue-200",
  reviewing: "bg-amber-50 text-amber-700 ring-amber-200",
  shortlisted: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rejected: "bg-red-50 text-[#E03A2F] ring-red-200",
};
