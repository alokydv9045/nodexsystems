import { promises as fs } from "fs";
import path from "path";
import { connectToDatabase } from "@/lib/db";
import {
  ApplicationModel,
  LeadModel,
  NewsletterModel,
} from "@/models";

export interface StoredLead {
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
  status: "new" | "contacted" | "won" | "lost";
  notes?: string;
  createdAt: string;
}

export interface StoredNewsletter {
  id: string;
  email: string;
  active: boolean;
  createdAt: string;
}

export interface StoredApplication {
  id: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  message: string;
  status: "new" | "reviewing" | "shortlisted" | "rejected";
  notes?: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), ".data");

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile<T>(filename: string, fallback: T): Promise<T> {
  try {
    await ensureDir();
    const raw = await fs.readFile(path.join(DATA_DIR, filename), "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filename: string, data: T): Promise<void> {
  await ensureDir();
  await fs.writeFile(
    path.join(DATA_DIR, filename),
    JSON.stringify(data, null, 2),
    "utf-8"
  );
}

// Simple in-memory sliding-window rate limiter (5 requests per minute per IP)
const rateLimitMap = new Map<string, number[]>();

export function checkRateLimit(ip: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (ts) => now - ts < windowMs
  );
  if (timestamps.length >= limit) {
    rateLimitMap.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return true;
}

export async function getLeads(): Promise<StoredLead[]> {
  const db = await connectToDatabase();
  if (db) {
    const docs = await LeadModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      email: d.email,
      phone: d.phone,
      company: d.company,
      service: d.service,
      budget: d.budget,
      timeline: d.timeline,
      message: d.message,
      source: d.source,
      status: d.status,
      notes: d.notes || "",
      createdAt: new Date(d.createdAt).toISOString(),
    }));
  }
  const list = await readJsonFile<StoredLead[]>("leads.json", []);
  return list.map((l) => ({ ...l, notes: l.notes || "" }));
}

export async function saveLead(
  input: Omit<StoredLead, "id" | "status" | "createdAt">
): Promise<StoredLead> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await LeadModel.create({ ...input, status: "new" });
    return {
      ...input,
      id: String(doc._id),
      status: "new",
      createdAt: new Date(doc.createdAt).toISOString(),
    };
  }
  const leads = await readJsonFile<StoredLead[]>("leads.json", []);
  const entry: StoredLead = {
    ...input,
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  leads.unshift(entry);
  await writeJsonFile("leads.json", leads);
  return entry;
}

export async function updateLead(
  id: string,
  patch: { status?: StoredLead["status"]; notes?: string }
): Promise<StoredLead | null> {
  const updateFields: Record<string, unknown> = {};
  if (patch.status !== undefined) updateFields.status = patch.status;
  if (patch.notes !== undefined) updateFields.notes = patch.notes;

  const db = await connectToDatabase();
  if (db) {
    const doc = await LeadModel.findByIdAndUpdate(id, updateFields, {
      new: true,
    }).lean();
    if (!doc) return null;
    return {
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      phone: doc.phone,
      company: doc.company,
      service: doc.service,
      budget: doc.budget,
      timeline: doc.timeline,
      message: doc.message,
      source: doc.source,
      status: doc.status,
      notes: doc.notes || "",
      createdAt: new Date(doc.createdAt).toISOString(),
    };
  }
  const leads = await readJsonFile<StoredLead[]>("leads.json", []);
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  leads[idx] = { ...leads[idx], ...updateFields };
  await writeJsonFile("leads.json", leads);
  return leads[idx];
}

export async function updateLeadStatus(
  id: string,
  status: StoredLead["status"]
): Promise<StoredLead | null> {
  return updateLead(id, { status });
}

export async function deleteLead(id: string): Promise<boolean> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await LeadModel.findByIdAndDelete(id).lean();
    return Boolean(doc);
  }
  const leads = await readJsonFile<StoredLead[]>("leads.json", []);
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  await writeJsonFile("leads.json", filtered);
  return true;
}

export async function getSubscribers(): Promise<StoredNewsletter[]> {
  const db = await connectToDatabase();
  if (db) {
    const docs = await NewsletterModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      email: d.email,
      active: Boolean(d.active),
      createdAt: new Date(d.createdAt).toISOString(),
    }));
  }
  return readJsonFile<StoredNewsletter[]>("newsletter.json", []);
}

export async function saveSubscriber(email: string): Promise<{
  subscriber: StoredNewsletter;
  alreadySubscribed: boolean;
}> {
  const db = await connectToDatabase();
  if (db) {
    const existing = await NewsletterModel.findOne({
      email: email.toLowerCase(),
    }).lean();
    if (existing) {
      return {
        subscriber: {
          id: String(existing._id),
          email: existing.email,
          active: Boolean(existing.active),
          createdAt: new Date(existing.createdAt).toISOString(),
        },
        alreadySubscribed: true,
      };
    }
    const created = await NewsletterModel.create({ email: email.toLowerCase() });
    return {
      subscriber: {
        id: String(created._id),
        email: created.email,
        active: true,
        createdAt: new Date(created.createdAt).toISOString(),
      },
      alreadySubscribed: false,
    };
  }
  const list = await readJsonFile<StoredNewsletter[]>("newsletter.json", []);
  const existing = list.find(
    (s) => s.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) {
    return { subscriber: existing, alreadySubscribed: true };
  }
  const entry: StoredNewsletter = {
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    email,
    active: true,
    createdAt: new Date().toISOString(),
  };
  list.unshift(entry);
  await writeJsonFile("newsletter.json", list);
  return { subscriber: entry, alreadySubscribed: false };
}

export async function updateSubscriber(
  id: string,
  active: boolean
): Promise<StoredNewsletter | null> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await NewsletterModel.findByIdAndUpdate(
      id,
      { active },
      { new: true }
    ).lean();
    if (!doc) return null;
    return {
      id: String(doc._id),
      email: doc.email,
      active: Boolean(doc.active),
      createdAt: new Date(doc.createdAt).toISOString(),
    };
  }
  const list = await readJsonFile<StoredNewsletter[]>("newsletter.json", []);
  const idx = list.findIndex((s) => s.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], active };
  await writeJsonFile("newsletter.json", list);
  return list[idx];
}

export async function deleteSubscriber(id: string): Promise<boolean> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await NewsletterModel.findByIdAndDelete(id).lean();
    return Boolean(doc);
  }
  const list = await readJsonFile<StoredNewsletter[]>("newsletter.json", []);
  const filtered = list.filter((s) => s.id !== id);
  if (filtered.length === list.length) return false;
  await writeJsonFile("newsletter.json", filtered);
  return true;
}

export async function getApplications(): Promise<StoredApplication[]> {
  const db = await connectToDatabase();
  if (db) {
    const docs = await ApplicationModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({
      id: String(d._id),
      jobTitle: d.jobTitle,
      name: d.name,
      email: d.email,
      phone: d.phone,
      portfolioUrl: d.portfolioUrl,
      resumeFileName: d.resumeFileName,
      message: d.message,
      status: (d.status as StoredApplication["status"]) || "new",
      notes: d.notes || "",
      createdAt: new Date(d.createdAt).toISOString(),
    }));
  }
  const list = await readJsonFile<StoredApplication[]>("applications.json", []);
  return list.map((a) => ({
    ...a,
    status: a.status || "new",
    notes: a.notes || "",
  }));
}

export async function saveApplication(
  input: Omit<StoredApplication, "id" | "status" | "notes" | "createdAt">
): Promise<StoredApplication> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await ApplicationModel.create({ ...input, status: "new" });
    return {
      ...input,
      id: String(doc._id),
      status: "new",
      notes: "",
      createdAt: new Date(doc.createdAt).toISOString(),
    };
  }
  const list = await readJsonFile<StoredApplication[]>("applications.json", []);
  const entry: StoredApplication = {
    ...input,
    id: `app_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    status: "new",
    notes: "",
    createdAt: new Date().toISOString(),
  };
  list.unshift(entry);
  await writeJsonFile("applications.json", list);
  return entry;
}

export async function updateApplication(
  id: string,
  patch: { status?: StoredApplication["status"]; notes?: string }
): Promise<StoredApplication | null> {
  const updateFields: Record<string, unknown> = {};
  if (patch.status !== undefined) updateFields.status = patch.status;
  if (patch.notes !== undefined) updateFields.notes = patch.notes;

  const db = await connectToDatabase();
  if (db) {
    const doc = await ApplicationModel.findByIdAndUpdate(id, updateFields, {
      new: true,
    }).lean();
    if (!doc) return null;
    return {
      id: String(doc._id),
      jobTitle: doc.jobTitle,
      name: doc.name,
      email: doc.email,
      phone: doc.phone,
      portfolioUrl: doc.portfolioUrl,
      resumeFileName: doc.resumeFileName,
      message: doc.message,
      status: (doc.status as StoredApplication["status"]) || "new",
      notes: doc.notes || "",
      createdAt: new Date(doc.createdAt).toISOString(),
    };
  }
  const list = await readJsonFile<StoredApplication[]>("applications.json", []);
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...updateFields };
  await writeJsonFile("applications.json", list);
  return list[idx];
}

export async function deleteApplication(id: string): Promise<boolean> {
  const db = await connectToDatabase();
  if (db) {
    const doc = await ApplicationModel.findByIdAndDelete(id).lean();
    return Boolean(doc);
  }
  const list = await readJsonFile<StoredApplication[]>("applications.json", []);
  const filtered = list.filter((a) => a.id !== id);
  if (filtered.length === list.length) return false;
  await writeJsonFile("applications.json", filtered);
  return true;
}
