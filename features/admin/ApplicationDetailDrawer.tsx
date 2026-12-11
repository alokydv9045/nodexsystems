"use client";

import { useState } from "react";
import {
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  Phone,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { ApplicationStatus, AppRow } from "./types";
import { APP_STATUS_STYLES } from "./types";

interface ApplicationDetailDrawerProps {
  application: AppRow;
  onClose: () => void;
  onUpdate: (
    id: string,
    patch: { status?: ApplicationStatus; notes?: string }
  ) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

export function ApplicationDetailDrawer({
  application,
  onClose,
  onUpdate,
  onDelete,
}: ApplicationDetailDrawerProps) {
  const [status, setStatus] = useState<ApplicationStatus>(
    application.status || "new"
  );
  const [notes, setNotes] = useState(application.notes || "");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate(application.id, { status, notes });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const ok = await onDelete(application.id);
      if (ok) onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Application details for ${application.name}`}
        className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-zinc-100 px-6 py-5">
          <div>
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ring-1 ${APP_STATUS_STYLES[application.status || "new"]}`}
            >
              {application.status || "new"}
            </span>
            <h2 className="mt-2 text-lg font-extrabold text-[#222222]">
              {application.name}
            </h2>
            <p className="text-xs font-semibold text-[#0099D6]">
              {application.jobTitle}
            </p>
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
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${application.email}?subject=${encodeURIComponent(`Your application for ${application.jobTitle} — NodeX Systems`)}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#222222] px-3.5 py-2 font-bold text-white transition hover:bg-[#E03A2F]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email Candidate
            </a>
            {application.portfolioUrl && (
              <a
                href={application.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 font-bold text-[#222222] transition hover:bg-zinc-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Portfolio / GitHub
              </a>
            )}
            {application.resumeFileName && (
              <a
                href={`/api/applications/resume/${encodeURIComponent(application.resumeFileName)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 font-bold text-[#0099D6] transition hover:bg-blue-100"
              >
                <FileText className="h-3.5 w-3.5" />
                View Resume PDF
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-4">
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Email</p>
              <p className="mt-0.5 break-all font-bold text-[#222222]">
                {application.email}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Phone</p>
              <p className="mt-0.5 flex items-center gap-1 font-semibold text-[#222222]">
                <Phone className="h-3 w-3 text-[#6B7280]" />
                {application.phone}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Applied On</p>
              <p className="mt-0.5 font-semibold text-[#222222]">
                {formatDate(application.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#6B7280]">Resume File</p>
              <p className="mt-0.5 truncate font-semibold text-[#222222]">
                {application.resumeFileName || "Not attached"}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Cover Note / Message
            </p>
            <div className="whitespace-pre-wrap rounded-2xl border border-zinc-200 bg-white p-4 leading-relaxed text-[#222222]">
              {application.message}
            </div>
          </div>

          <div className="space-y-3 border-t border-zinc-100 pt-4">
            <div>
              <label className="mb-1 block font-bold text-[#222222]">
                Hiring Stage
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#222222] outline-none focus:border-[#0099D6]"
              >
                <option value="new">New</option>
                <option value="reviewing">Reviewing</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-bold text-[#222222]">
                Reviewer Notes
              </label>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Interview feedback, technical round notes..."
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-xs text-[#222222] outline-none focus:border-[#0099D6]"
              />
            </div>
          </div>
        </div>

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
