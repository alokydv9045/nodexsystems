"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackIcon } from "@/components/ui/PackIcon";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const serviceOptions = [
  "AI-Powered School ERP System",
  "Smart Test & Admission System",
  "Startup MVP & Modern Web (Next.js / MERN)",
  "Custom & Headless E-Commerce",
  "AI Assistant & Workflow Automation",
  "IT Solution Consulting & Audit",
];

const featureOptions = [
  "User Auth & Role-Based Access",
  "Admin Dashboard & Analytics",
  "Payment Gateway (Razorpay / Stripe)",
  "WhatsApp / Email Notifications",
  "AI Chatbot or LLM Integration",
  "Multi-Tenant / SaaS Billing",
  "REST / GraphQL API Integrations",
  "VPS / Cloud CI/CD Deployment",
];

const budgetOptions = [
  "₹35,000 – ₹75,000 ($500–$900)",
  "₹75,000 – ₹2,00,000 ($900–$2.5k)",
  "₹2,00,000 – ₹5,00,000 ($2.5k–$6k)",
  "₹5,00,000+ ($6k+)",
];

const timelineOptions = [
  "Urgent (2–4 Weeks)",
  "1–2 Months",
  "3–4 Months",
  "Flexible / Ongoing",
];

export default function EstimateProjectPage() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(serviceOptions[0]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "User Auth & Role-Based Access",
    "Admin Dashboard & Analytics",
  ]);
  const [budget, setBudget] = useState(budgetOptions[1]);
  const [timeline, setTimeline] = useState(timelineOptions[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const compiledMessage = `Features: ${
        selectedFeatures.join(", ") || "Standard"
      }\nNotes: ${notes || "None provided"}`;
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service,
          budget,
          timeline,
          message: compiledMessage.length >= 10 ? compiledMessage : `${compiledMessage} — Project estimate request.`,
          source: "estimate-wizard",
          consent,
          website: "",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const msg = data.message || "Please check your details and try again.";
        setError(msg);
        toast.error(msg);
        setSubmitting(false);
        return;
      }
      setSuccessMsg(data.message);
      toast.success("Project estimate submitted!");
    } catch {
      setError("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Estimate Your Software Project"
          subtitle="Answer 4 quick steps — our senior engineering team will reply within 48 hours with scope, architecture, and pricing."
        />

        {successMsg ? (
          <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-xl ring-1 ring-zinc-100">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
            <h2 className="mt-4 text-2xl font-extrabold text-[#222222]">
              Estimate Request Received!
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">{successMsg}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white hover:bg-[#E03A2F]"
              >
                Back to Home
              </Link>
              <Link
                href="/case-studies"
                className="rounded-xl border border-zinc-200 px-6 py-3 text-sm font-bold text-[#222222] hover:bg-zinc-50"
              >
                Explore Case Studies
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-zinc-100 sm:p-10">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs font-bold text-[#6B7280]">
                <span className="inline-flex items-center gap-2">
                  <PackIcon name="calc" size={22} variant="tile" className="rounded" />
                  Step {step} of 4
                </span>
                <span>{Math.round((step / 4) * 100)}% Complete</span>
              </div>
              <Progress value={(step / 4) * 100} className="mt-2" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.2 }}
              >
                {step === 1 && (
              <div>
                <h2 className="text-xl font-bold text-[#222222]">
                  1. What are you looking to build?
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {serviceOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setService(opt)}
                      className={cn(
                        "rounded-2xl border p-4 text-left text-sm font-semibold transition",
                        service === opt
                          ? "border-[#222222] bg-[#222222] text-white shadow-md"
                          : "border-zinc-200 bg-white text-[#222222] hover:border-[#E03A2F]"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold text-[#222222]">
                  2. Select key modules you need
                </h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {featureOptions.map((feat) => {
                    const active = selectedFeatures.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => toggleFeature(feat)}
                        className={cn(
                          "flex items-center justify-between rounded-2xl border p-4 text-left text-sm font-semibold transition",
                          active
                            ? "border-[#E03A2F] bg-red-50 text-[#222222]"
                            : "border-zinc-200 bg-white text-[#6B7280] hover:border-zinc-300"
                        )}
                      >
                        <span>{feat}</span>
                        {active && <CheckCircle2 className="h-4 w-4 text-[#E03A2F]" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[#222222]">
                    3. Estimated budget &amp; launch timeline
                  </h2>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    Helps us recommend the right architecture (MVP vs full platform).
                  </p>
                </div>

                <div>
                  <p className="mb-2.5 text-xs font-bold uppercase text-[#6B7280]">
                    Budget Range
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {budgetOptions.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-left text-sm font-semibold transition",
                          budget === b
                            ? "border-[#222222] bg-[#222222] text-white"
                            : "border-zinc-200 text-[#222222] hover:border-[#E03A2F]"
                        )}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 text-xs font-bold uppercase text-[#6B7280]">
                    Target Timeline
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {timelineOptions.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimeline(t)}
                        className={cn(
                          "rounded-xl border px-4 py-3 text-left text-sm font-semibold transition",
                          timeline === t
                            ? "border-[#E03A2F] bg-[#E03A2F] text-white"
                            : "border-zinc-200 text-[#222222] hover:border-[#222222]"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <form id="estimate-final-form" onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-bold text-[#222222]">
                  4. Where should we send your estimate?
                </h2>

                <div className="rounded-xl bg-zinc-50 p-4 text-xs text-[#6B7280]">
                  <strong className="text-[#222222]">Summary:</strong> {service} ·{" "}
                  {budget} · {timeline} · {selectedFeatures.length} modules selected
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name *"
                  />
                  <Input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email *"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp"
                  />
                  <Input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company / Organization"
                  />
                </div>

                <Textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional project details, reference links, or goals..."
                />

                <label className="flex items-start gap-2 text-xs text-[#6B7280]">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#E03A2F]"
                  />
                  <span>
                    I accept the{" "}
                    <Link href="/privacy-policy" className="underline">
                      Privacy Policy
                    </Link>{" "}
                    and request an official estimate from NodeX Systems.
                  </span>
                </label>

                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-[#E03A2F]">
                    {error}
                  </p>
                )}
              </form>
            )}
              </motion.div>
            </AnimatePresence>

            {/* Footer Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-zinc-100 pt-6">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-semibold text-[#222222] transition hover:bg-zinc-50 disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#222222] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#E03A2F]"
                >
                  Next Step
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  form="estimate-final-form"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E03A2F] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#c83026] disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {submitting ? "Submitting..." : "Get My Free Estimate"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
