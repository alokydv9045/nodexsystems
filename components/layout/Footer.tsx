"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { NodeXLogo } from "./NodeXLogo";
import { siteConfig } from "@/data/siteConfig";
import { blogPostsData } from "@/data/content";
import { formatDate } from "@/lib/utils";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(data.message || "Could not subscribe.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  const latestPosts = blogPostsData.slice(0, 2);

  return (
    <footer className="mt-16 rounded-t-[32px] bg-[#222222] text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        {/* Newsletter Row with yellow left bar */}
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-1 h-10 w-1 shrink-0 rounded-full bg-[#FAD200]" />
            <div>
              <h3 className="text-lg font-bold text-white">
                Subscribe to NodeX Engineering Insights
              </h3>
              <p className="text-xs text-zinc-400 sm:text-sm">
                Practical guides on Next.js, MERN, AI automation, and shipping reliable products. No spam.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto lg:min-w-[380px]"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your work email"
              aria-label="Newsletter email address"
              className="w-full rounded-xl border border-white/15 bg-[#181818] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FAD200] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FAD200] px-6 py-2.5 text-sm font-bold text-[#222222] transition hover:bg-yellow-300 disabled:opacity-60"
            >
              {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
              Signup
            </button>
          </form>
        </div>

        {feedback && (
          <div
            className={`mt-3 flex items-center gap-2 text-xs font-medium ${
              status === "success" ? "text-emerald-400" : "text-[#E03A2F]"
            }`}
          >
            {status === "success" && <CheckCircle2 className="h-4 w-4" />}
            <span>{feedback}</span>
          </div>
        )}

        {/* 4 Footer Columns */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand + Location */}
          <div>
            <NodeXLogo dark />
            <p className="mt-4 text-xs leading-relaxed text-zinc-400">
              {siteConfig.legalName} designs and builds scalable web, mobile, and AI-powered products for startups, schools, clinics, and enterprises.
            </p>
            <ul className="mt-5 space-y-2.5 text-xs text-zinc-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FAD200]" />
                <span>{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E03A2F]" />
                <a
                  href={`mailto:${siteConfig.contact.emailInfo}`}
                  className="hover:text-white"
                >
                  {siteConfig.contact.emailInfo}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0099D6]" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Sales Inquiry */}
          <div>
            <h4 className="text-sm font-bold text-white">Sales Inquiry</h4>
            <span className="mt-1.5 block h-0.5 w-8 rounded-full bg-[#FAD200]" />
            <ul className="mt-5 space-y-3 text-xs text-zinc-300">
              <li>
                <span className="block text-zinc-500">Project Estimates</span>
                <a
                  href={`mailto:${siteConfig.contact.emailSales}`}
                  className="font-medium text-white hover:text-[#FAD200]"
                >
                  {siteConfig.contact.emailSales}
                </a>
              </li>
              <li>
                <span className="block text-zinc-500">Direct Call / WhatsApp</span>
                <a
                  href={siteConfig.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white hover:text-[#FAD200]"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <span className="block text-zinc-500">Working Hours</span>
                <span>{siteConfig.contact.hours}</span>
              </li>
              <li className="pt-1">
                <Link
                  href="/estimate-project"
                  className="inline-flex items-center rounded-lg bg-[#E03A2F] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#c83026]"
                >
                  Estimate Your Project →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white">Quick Links</h4>
            <span className="mt-1.5 block h-0.5 w-8 rounded-full bg-[#FAD200]" />
            <ul className="mt-5 space-y-2.5 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-white transition">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition">
                  Our Work Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Latest From Our Blog */}
          <div>
            <h4 className="text-sm font-bold text-white">Latest From Our Blog</h4>
            <span className="mt-1.5 block h-0.5 w-8 rounded-full bg-[#FAD200]" />
            <div className="mt-5 space-y-4">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block rounded-xl bg-white/5 p-3 transition hover:bg-white/10"
                >
                  <p className="line-clamp-2 text-xs font-semibold text-white group-hover:text-[#FAD200]">
                    {post.title}
                  </p>
                  <p className="mt-1.5 text-[11px] text-zinc-400">
                    {formatDate(post.publishedAt)} · {post.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/faqs" className="hover:text-white">
              FAQs
            </Link>
            <span>·</span>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>

          <p className="text-center">
            © 2026 {siteConfig.legalName} · Bareilly, Uttar Pradesh
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/company/nodexsystems"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg bg-white/5 p-2 text-zinc-300 transition hover:bg-[#0099D6] hover:text-white"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
            <a
              href="https://github.com/nodexsystems"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg bg-white/5 p-2 text-zinc-300 transition hover:bg-white hover:text-[#222222]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
            <a
              href="https://x.com/nodexsystems"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="rounded-lg bg-white/5 p-2 text-zinc-300 transition hover:bg-white hover:text-[#222222]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/nodexsystems"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-lg bg-white/5 p-2 text-zinc-300 transition hover:bg-[#E03A2F] hover:text-white"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3Z" />
              </svg>
            </a>
            <a
              href="https://youtube.com/@nodexsystems"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="rounded-lg bg-white/5 p-2 text-zinc-300 transition hover:bg-[#E03A2F] hover:text-white"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9c.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83c-.25.9-.83 1.48-1.73 1.73c-.47.13-1.33.22-2.65.28c-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44c-.9-.25-1.48-.83-1.73-1.73c-.13-.47-.22-1.1-.28-1.9c-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83c.25-.9.83-1.48 1.73-1.73c.47-.13 1.33-.22 2.65-.28c1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44c.9.25 1.48.83 1.73 1.73Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Interactive Spotlight Watermark */}
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setSpot({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              active: true,
            });
          }}
          onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
          className="relative mt-10 cursor-default select-none overflow-hidden pt-4 text-center"
        >
          <p className="whitespace-nowrap text-[6.2vw] font-extrabold uppercase leading-[0.9] tracking-tighter text-zinc-800/80 sm:text-[6.0vw] lg:text-[4.8rem]">
            NODEX SYSTEMS PVT. LTD.
          </p>
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 whitespace-nowrap bg-clip-text pt-4 text-[6.2vw] font-extrabold uppercase leading-[0.9] tracking-tighter text-transparent transition-opacity duration-300 sm:text-[6.0vw] lg:text-[4.8rem]"
            style={{
              opacity: spot.active ? 1 : 0,
              backgroundImage: `radial-gradient(240px at ${spot.x}px ${spot.y}px, #FAD200, #E03A2F 45%, transparent 75%)`,
            }}
          >
            NODEX SYSTEMS PVT. LTD.
          </p>
        </div>
      </div>
    </footer>
  );
}
