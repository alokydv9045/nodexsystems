"use client";

import { useState } from "react";
import {
  Building2,
  Calendar,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { LeadRow, LeadStatus } from "./types";
import { LEAD_STATUS_STYLES } from "./types";

interface LeadDetailDrawerProps {
  lead: LeadRow;
  onClose: () => void;
  onUpdate: (id: string, patch: { status?: LeadStatus; notes?: string }) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

export function LeadDetailDrawer({
  lead,
  onClose,
  onUpdate,
  onDelete,
}: LeadDetailDrawerProps) {
  const [status, setStatus] = useState<LeadStatus>(lead.status);
  const [notes, setNotes] = useState(lead.notes || "");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(lead.id, { status, notes });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const ok = await onDelete(lead.id);
      if (ok) onClose();
    } finally {
      setDeleting(false);
    }
  };

  const cleanPhone = lead.phone?.replace(/[^\d+]/g, "");

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Lead details for ${lead.name}`}
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-zinc-100 px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ring-1 ${LEAD_STATUS_STYLES[lead.status]}`}
              >
                {lead.status}
              </span>
              <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-[#6B7280]">
                {lead.source}
              </span>
            </div>
            <h2 className="mt-2 text-lg font-extrabold text-[#222222]">{lead.name}</h2>
            <p className="text-xs text-[#6B7280]">{lead.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-zinc-100 hover:text-[#222222]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-xs">
          {/* Quick Contact Actions */}
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${lead.email}?subject=${encodeURIComponent(`Re: ${lead.service} — NodeX Systems`)}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#222222] px-3.5 py-2 font-bold text-white transition hover:bg-[#E03A2F]"
            >
              <Mail className="h-3.5 w-3.5" />
              Reply via Email
            </a>
            {cleanPhone && (
              <a
                href={`https://wa.me/${cleanPhone.replace(/^\+/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 font-bold text-emerald-700 transition hover:bg-emerald-100"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            )}
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4">
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Service Requested</p>
              <p className="mt-0.5 font-bold text-[#222222]">{lead.service}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Estimated Budget</p>
              <p className="mt-0.5 font-bold text-[#222222]">{lead.budget || "Not specified"}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Timeline</p>
              <p className="mt-0.5 font-semibold text-[#222222]">{lead.timeline || "Flexible"}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Received On</p>
              <p className="mt-0.5 flex items-center gap-1 font-semibold text-[#222222]">
                <Calendar className="h-3 w-3 text-[#6B7280]" />
                {formatDate(lead.createdAt)}
              </p>
            </div>
            {lead.phone && (
              <div>
                <p className="text-[11px] font-semibold text-[#6B7280]">Phone</p>
                <p className="mt-0.5 flex items-center gap-1 font-semibold text-[#222222]">
                  <Phone className="h-3 w-3 text-[#6B7280]" />
                  {lead.phone}
                </p>
              </div>
            )}
            {lead.company && (
              <div>
                <p className="text-[11px] font-semibold text-[#6B7280]">Company</p>
                <p className="mt-0.5 flex items-center gap-1 font-semibold text-[#222222]">
                  <Building2 className="h-3 w-3 text-[#6B7280]" />
                  {lead.company}
                </p>
              </div>
            )}
          </div>

          {/* Client Message */}
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Project Brief / Message
            </p>
            <div className="whitespace-pre-wrap rounded-2xl border border-zinc-200 bg-white p-4 leading-relaxed text-[#222222]">
              {lead.message}
            </div>
          </div>

          {/* CRM Status & Internal Notes */}
          <div className="space-y-3 border-t border-zinc-100 pt-4">
            <div>
              <label className="mb-1 block font-bold text-[#222222]">
                Pipeline Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as LeadStatus)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#222222] outline-none focus:border-[#0099D6]"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="won">Won</option>
                <option value="lost">Lost</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-bold text-[#222222]">
                Internal Admin Notes
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add call summary, proposal link, or follow-up date..."
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-xs text-[#222222] outline-none focus:border-[#0099D6]"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50 px-6 py-4">
          {confirmDelete ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="inline-flex items-center gap-1 rounded-xl bg-[#E03A2F] px-3 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-[#6B7280]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-bold text-[#E03A2F] hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#222222] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0099D6] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
