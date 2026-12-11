"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema, type LeadInput } from "@/lib/validators";

export function QuickHireForm({ roleTitle, slug }: { roleTitle: string; slug: string }) {
  const [doneMsg, setDoneMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema) as never,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: `Hire ${roleTitle}`,
      budget: "Monthly Dedicated",
      timeline: "Immediate (48 hrs)",
      message: `Looking to hire a dedicated ${roleTitle} for our team.`,
      source: `hire/${slug}`,
      consent: true,
      website: "",
    },
  });

  const onSubmit = async (values: LeadInput) => {
    setErrMsg(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrMsg(data.message || "Failed to submit request.");
        return;
      }
      setDoneMsg(data.message);
      reset();
    } catch {
      setErrMsg("Network error. Please try again.");
    }
  };

  if (doneMsg) {
    return (
      <div className="rounded-2xl bg-white p-6 text-[#222222] shadow-xl">
        <CheckCircle2 className="h-9 w-9 text-emerald-600" />
        <h3 className="mt-3 text-lg font-bold">Request Received!</h3>
        <p className="mt-1 text-sm text-[#6B7280]">{doneMsg}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3.5 rounded-2xl bg-white p-6 text-[#222222] shadow-xl"
    >
      <input type="text" className="hidden" tabIndex={-1} {...register("website")} />
      <h3 className="text-lg font-bold">Hire {roleTitle} Now</h3>
      <p className="text-xs text-[#6B7280]">
        Get vetted developer profiles &amp; availability within 24 hours.
      </p>

      <div>
        <input
          type="text"
          placeholder="Your Name *"
          {...register("name")}
          className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#E03A2F]"
        />
        {errors.name && <p className="mt-1 text-xs text-[#E03A2F]">{errors.name.message}</p>}
      </div>

      <div>
        <input
          type="email"
          placeholder="Work Email *"
          {...register("email")}
          className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#E03A2F]"
        />
        {errors.email && <p className="mt-1 text-xs text-[#E03A2F]">{errors.email.message}</p>}
      </div>

      <div>
        <input
          type="tel"
          placeholder="Phone / WhatsApp"
          {...register("phone")}
          className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#E03A2F]"
        />
      </div>

      <div>
        <textarea
          rows={3}
          placeholder="Tech stack & sprint requirements *"
          {...register("message")}
          className="w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#E03A2F]"
        />
        {errors.message && <p className="mt-1 text-xs text-[#E03A2F]">{errors.message.message}</p>}
      </div>

      {errMsg && <p className="text-xs font-medium text-[#E03A2F]">{errMsg}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E03A2F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#c83026] disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        Request Developer Profiles
      </button>
    </form>
  );
}
