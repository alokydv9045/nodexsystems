"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { PackIcon } from "@/components/ui/PackIcon";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "Invalid credentials.");
        setLoading(false);
        return;
      }
      const isAdminSubdomain =
        typeof window !== "undefined" &&
        window.location.hostname.startsWith("admin.");
      router.push(isAdminSubdomain ? "/" : "/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-zinc-50/70 px-4 py-16">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl ring-1 ring-zinc-200/70">
        <PackIcon name="lock" size={48} variant="tile" className="rounded-2xl" />
        <h1 className="mt-5 text-2xl font-extrabold text-[#222222]">
          NodeX Admin Console
        </h1>
        <p className="mt-1 text-xs text-[#6B7280]">
          Sign in with your administrator credentials to manage leads and submissions.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#222222]">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="systemsnodex@gmail.com"
              className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#222222]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#E03A2F]"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-[#E03A2F]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#E03A2F] disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign In
          </button>
        </form>
      </div>
    </section>
  );
}
