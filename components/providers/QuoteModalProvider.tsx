"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { leadSchema, type LeadInput } from "@/lib/validators";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface QuoteContextValue {
  openQuoteModal: (defaultService?: string, source?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuoteModal() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used inside QuoteModalProvider");
  }
  return ctx;
}

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema) as never,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "Web & Full-Stack Development",
      budget: "₹50,000 – ₹1,50,000",
      timeline: "1–2 Months",
      message: "",
      source: "quote-modal",
      consent: true,
      website: "",
    },
  });

  const openQuoteModal = useCallback(
    (defaultService?: string, source?: string) => {
      setSubmittedMsg(null);
      setServerError(null);
      if (defaultService) setValue("service", defaultService);
      if (source) setValue("source", source);
      setIsOpen(true);
    },
    [setValue]
  );

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const onSubmit = async (values: LeadInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const msg = data.message || "Could not submit your inquiry.";
        setServerError(msg);
        toast.error(msg);
        return;
      }
      setSubmittedMsg(data.message);
      toast.success("Project quote request received!");
      reset();
    } catch {
      setServerError("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <QuoteContext.Provider value={{ openQuoteModal, closeQuoteModal }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <div className="flex items-center gap-2.5">
            <span className="h-6 w-1 rounded-full bg-[#E03A2F]" />
            <DialogTitle>Request A Project Quote</DialogTitle>
          </div>
          <p className="mt-1.5 text-sm text-[#6B7280]">
            Share your requirements and get a clear scope, timeline, and estimate within 24–48 hours.
          </p>

              {submittedMsg ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h4 className="mt-3 text-lg font-bold text-[#222222]">
                    Inquiry Received!
                  </h4>
                  <p className="mt-1 text-sm text-zinc-600">{submittedMsg}</p>
                  <button
                    type="button"
                    onClick={closeQuoteModal}
                    className="mt-5 rounded-lg bg-[#222222] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E03A2F]"
                  >
                    Back to Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
                  {/* Honeypot */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    {...register("website")}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#222222]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Aalok Kumar"
                        {...register("name")}
                        className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#E03A2F]">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#222222]">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        placeholder="you@company.com"
                        {...register("email")}
                        className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#E03A2F]">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#222222]">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 9259447270"
                        {...register("phone")}
                        className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#222222]">
                        Service Needed *
                      </label>
                      <select
                        {...register("service")}
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                      >
                        <option>AI-Powered School ERP</option>
                        <option>Smart Test &amp; Admission System</option>
                        <option>Startup MVP &amp; Modern Web</option>
                        <option>Custom &amp; Headless E-Commerce</option>
                        <option>AI Assistant &amp; Automation</option>
                        <option>IT Solution Consulting</option>
                        <option>Web & Full-Stack Development</option>
                        <option>Mobile App (React Native / Flutter)</option>
                        <option>Hire Dedicated Developers</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#222222]">
                        Estimated Budget
                      </label>
                      <select
                        {...register("budget")}
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                      >
                        <option>₹35,000 – ₹75,000 ($500–$900)</option>
                        <option>₹75,000 – ₹2,00,000 ($900–$2.5k)</option>
                        <option>₹2,00,000 – ₹5,00,000 ($2.5k–$6k)</option>
                        <option>₹5,00,000+ ($6k+)</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#222222]">
                        Target Timeline
                      </label>
                      <select
                        {...register("timeline")}
                        className="w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                      >
                        <option>Urgent (2–4 Weeks)</option>
                        <option>1–2 Months</option>
                        <option>3+ Months</option>
                        <option>Ongoing Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#222222]">
                      Project Brief *
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your product goals, key features, or reference links..."
                      {...register("message")}
                      className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#E03A2F]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#E03A2F]">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <label className="flex items-start gap-2 text-xs text-[#6B7280]">
                    <input
                      type="checkbox"
                      {...register("consent")}
                      className="mt-0.5 accent-[#E03A2F]"
                    />
                    <span>
                      I agree to the NodeX Systems{" "}
                      <a href="/privacy-policy" className="underline hover:text-[#222222]">
                        Privacy Policy
                      </a>{" "}
                      and consent to being contacted regarding this inquiry.
                    </span>
                  </label>

                  {serverError && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-[#E03A2F]">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#222222] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E03A2F] disabled:opacity-60"
                  >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isSubmitting ? "Sending Inquiry..." : "Submit Project Request"}
                  </button>
                </form>
              )}
        </DialogContent>
      </Dialog>
    </QuoteContext.Provider>
  );
}
