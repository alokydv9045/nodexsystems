"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Loader2, MapPin, Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageAsset } from "@/lib/assets";

const openRoles = [
  {
    title: "Full-Stack MERN / Next.js Engineer",
    location: "Bareilly / Remote (India)",
    type: "Full-Time",
    summary: "Build production Next.js App Router apps, Node.js APIs, and MongoDB/PostgreSQL schemas.",
  },
  {
    title: "React Native / Flutter Mobile Developer",
    location: "Bareilly / Hybrid",
    type: "Full-Time",
    summary: "Ship smooth cross-platform Android & iOS apps with clean state management and REST integrations.",
  },
  {
    title: "UI/UX Designer (Figma + Tailwind)",
    location: "Remote",
    type: "Contract / Full-Time",
    summary: "Design clean SaaS dashboards, mobile flows, and developer-ready Figma design systems.",
  },
];

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(openRoles[0].title);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [doneMsg, setDoneMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("jobTitle", selectedRole);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("portfolioUrl", portfolioUrl);
      formData.append("message", message);
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const res = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "Could not submit application.");
        setSubmitting(false);
        return;
      }
      setDoneMsg(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setPortfolioUrl("");
      setResumeFile(null);
      setMessage("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Careers at NodeX Systems"
          subtitle="Join a product-minded engineering team shipping real web, mobile, and AI software."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-sm ring-1 ring-zinc-200/70">
              <Image
                src={pageAsset("company", "careers", "card")}
                alt="Careers at NodeX Systems"
                width={520}
                height={220}
                className="h-40 w-full rounded-xl object-cover"
              />
            </div>
            {openRoles.map((role) => (
              <div
                key={role.title}
                onClick={() => setSelectedRole(role.title)}
                className={`cursor-pointer rounded-2xl border bg-white p-6 transition ${
                  selectedRole === role.title
                    ? "border-[#E03A2F] shadow-md"
                    : "border-zinc-200 hover:border-zinc-300"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-[#222222]">
                    <Briefcase className="h-3.5 w-3.5 text-[#E03A2F]" />
                    {role.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                    <MapPin className="h-3.5 w-3.5" />
                    {role.location}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-[#222222]">
                  {role.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#6B7280]">{role.summary}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white p-6 shadow-xl ring-1 ring-zinc-100 sm:p-8">
              <h2 className="text-xl font-bold text-[#222222]">
                Apply for: <span className="text-[#E03A2F]">{selectedRole}</span>
              </h2>

              {doneMsg ? (
                <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <p className="mt-2 text-sm font-semibold text-[#222222]">
                    {doneMsg}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="mt-5 space-y-4">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email *"
                      className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
                    />
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone *"
                      className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
                    />
                  </div>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="GitHub / Portfolio Link (https://...)"
                    className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
                  />
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                      Resume PDF (Optional, max 5 MB)
                    </label>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      className="w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-xs text-[#6B7280] file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-100 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#222222]"
                    />
                  </div>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about projects you have built and your core stack *"
                    className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
                  />

                  {error && (
                    <p className="text-xs font-semibold text-[#E03A2F]">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#E03A2F] disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
