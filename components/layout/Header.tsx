"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { NodeXLogo } from "./NodeXLogo";
import { PackIcon } from "@/components/ui/PackIcon";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { industryIconMap, serviceIconMap } from "@/lib/assets";
import { navConfig } from "@/data/navConfig";
import { cn } from "@/lib/utils";

type MenuKey =
  | "services"
  | "industry"
  | "solution"
  | "resources"
  | "company"
  | null;

const underlineColorClass: Record<string, string> = {
  yellow: "border-[#FAD200]",
  red: "border-[#E03A2F]",
  blue: "border-[#0099D6]",
  emerald: "border-emerald-500",
};

export function Header() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuKey>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (activeMenu !== null) setActiveMenu(null);
    if (mobileOpen) setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleMouseEnter = (key: MenuKey) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setActiveMenu(key);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 130);
  };

  const isNavActive = (prefix: string) =>
    prefix === "/" ? pathname === "/" : pathname.startsWith(prefix);

  return (
    <header
      onMouseLeave={handleMouseLeave}
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "rounded-b-2xl bg-white/95 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur-md"
          : "bg-white"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-18 sm:px-6 lg:px-8">
        <NodeXLogo className="shrink-0" />

        {/* Desktop Nav (xl+ to prevent crowding at 1024px; lg gets clean compact spacing) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          <Link
            href="/"
            className={cn(
              "rounded-lg px-2.5 py-2 text-[13px] font-semibold transition xl:px-3 xl:text-sm",
              isNavActive("/")
                ? "text-[#E03A2F]"
                : "text-[#222222] hover:text-[#E03A2F]"
            )}
          >
            Home
          </Link>

          {(
            [
              { key: "services", label: "Services", href: "/services" },
              { key: "industry", label: "Industry", href: "/industries" },
              { key: "solution", label: "Solution", href: "/solutions" },
              { key: "resources", label: "Resources", href: "/blog" },
              { key: "company", label: "Company", href: "/about" },
            ] as const
          ).map((item) => {
            const open = activeMenu === item.key;
            const active = isNavActive(item.href);
            return (
              <div
                key={item.key}
                onMouseEnter={() => handleMouseEnter(item.key)}
                className="relative"
              >
                <Link
                  href={item.href}
                  aria-expanded={open}
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-semibold transition xl:px-3 xl:text-sm",
                    active || open
                      ? "text-[#E03A2F]"
                      : "text-[#222222] hover:text-[#E03A2F]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      open && "rotate-180"
                    )}
                  />
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden lg:block">
            <Link
              href="/estimate-project"
              className="btn-rainbow-border"
            >
              <span className="!px-3.5 !py-2 !text-xs xl:!px-5 xl:!py-2.5 xl:!text-sm">
                Estimate Your Project
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-[#222222] transition hover:bg-zinc-100 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menus & Dropdowns */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            onMouseEnter={() => handleMouseEnter(activeMenu)}
            className="absolute left-0 right-0 top-full z-40 hidden border-t border-zinc-100 bg-white/98 shadow-2xl backdrop-blur-md lg:block"
          >
            <div className="mx-auto max-w-7xl px-8 py-7">
              {activeMenu === "services" && (
                <div>
                  <div className="grid grid-cols-4 gap-8">
                    {navConfig.servicesColumns.map((col) => (
                      <div key={col.title}>
                        <h3
                          className={cn(
                            "border-b-2 pb-2 text-sm font-bold text-[#222222]",
                            underlineColorClass[col.dotColor]
                          )}
                        >
                          {col.title}
                        </h3>
                        <ul className="mt-3.5 space-y-2.5">
                          {col.items.map((link) => {
                            const slug = link.href.replace("/services/", "");
                            const iconName = serviceIconMap[slug] || "code";
                            return (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                                >
                                  <PackIcon
                                    name={iconName}
                                    size={20}
                                    variant="tile"
                                    className="rounded-md transition-transform group-hover:scale-110"
                                  />
                                  <span>{link.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Pill Links + Brand Strip */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {navConfig.servicePills.map((pill) => {
                        const slug = pill.href.replace("/services/", "");
                        const iconName = serviceIconMap[slug] || "uiux";
                        return (
                          <Link
                            key={pill.href}
                            href={pill.href}
                            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-xs font-semibold text-[#222222] transition hover:border-[#E03A2F] hover:bg-red-50 hover:text-[#E03A2F]"
                          >
                            <PackIcon name={iconName} size={18} variant="tile" className="rounded" />
                            {pill.label}
                          </Link>
                        );
                      })}
                    </div>
                    <p className="text-xs font-medium text-[#6B7280]">
                      One dedicated team from architecture to VPS/cloud launch.
                    </p>
                  </div>
                </div>
              )}

              {activeMenu === "industry" && (
                <div className="grid grid-cols-3 gap-8">
                  <div className="col-span-2 grid grid-cols-2 gap-x-8 gap-y-2">
                    {navConfig.industries.map((ind) => {
                      const slug = ind.href.replace("/industries/", "");
                      const iconName = industryIconMap[slug] || "globe";
                      return (
                        <Link
                          key={ind.href}
                          href={ind.href}
                          className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#222222] transition hover:bg-zinc-50 hover:text-[#E03A2F]"
                        >
                          <PackIcon name={iconName} size={20} variant="tile" className="rounded" />
                          {ind.label}
                        </Link>
                      );
                    })}
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200/70">
                    <h4 className="text-sm font-bold text-[#222222]">
                      Domain-Tailored Software
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                      From G.D. Goenka Admission Kiosks to Shivani Clinic booking portals, we ship compliant industry workflows.
                    </p>
                    <Link
                      href="/industries"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                    >
                      Explore All 12 Industries <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === "solution" && (
                <div className="grid grid-cols-3 gap-8">
                  <div className="col-span-2 grid grid-cols-2 gap-8">
                    <div>
                      <h3 className="border-b-2 border-[#E03A2F] pb-2 text-sm font-bold text-[#222222]">
                        EdTech &amp; Campus AI
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        <li>
                          <Link
                            href="/solutions/ai-school-erp"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="edu" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>AI-Powered School ERP</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/solutions/smart-test-system"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="testing" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Smart Test &amp; Exam System</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/solutions/admission-kiosk"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="kiosk" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Admission Assessment Kiosk</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="border-b-2 border-[#FAD200] pb-2 text-sm font-bold text-[#222222]">
                        Verification &amp; Hiring AI
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        <li>
                          <Link
                            href="/solutions/qr-verification-system"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="qr" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>QR Verification System</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/solutions/ai-interview-assistant"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="aibot" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>AI Interview Assistant</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200/70">
                    <h4 className="text-sm font-bold text-[#222222]">
                      Ready-to-Deploy Platforms
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                      Launch proven AI School ERPs, smart test engines, campus kiosks, and QR verification portals tailored to your brand.
                    </p>
                    <Link
                      href="/solutions"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                    >
                      Explore All Solutions <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === "resources" && (
                <div className="grid grid-cols-3 gap-8">
                  <div className="col-span-2 grid grid-cols-2 gap-8">
                    <div>
                      <h3 className="border-b-2 border-[#0099D6] pb-2 text-sm font-bold text-[#222222]">
                        Knowledge &amp; Insights
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        <li>
                          <Link
                            href="/blog"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="doc" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Blog &amp; Engineering Insights</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/faqs"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="faq" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Frequently Asked Questions</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="border-b-2 border-[#E03A2F] pb-2 text-sm font-bold text-[#222222]">
                        Our Work &amp; Proof
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        <li>
                          <Link
                            href="/case-studies"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="chart" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Case Studies</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/portfolio"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="layers" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Our Work Portfolio</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200/70">
                    <h4 className="text-sm font-bold text-[#222222]">
                      Real Deployments &amp; Guides
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                      Explore G.D. Goenka Admission Kiosks, QR Verification, FloodLens AI, and practical engineering articles.
                    </p>
                    <Link
                      href="/case-studies"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                    >
                      View Case Studies <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {activeMenu === "company" && (
                <div className="grid grid-cols-3 gap-8">
                  <div className="col-span-2 grid grid-cols-2 gap-8">
                    <div>
                      <h3 className="border-b-2 border-[#FAD200] pb-2 text-sm font-bold text-[#222222]">
                        About NodeX Systems
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        <li>
                          <Link
                            href="/about"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="building" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>About NodeX Systems</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/careers"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="careers" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Careers &amp; Open Roles</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="border-b-2 border-[#E03A2F] pb-2 text-sm font-bold text-[#222222]">
                        Connect &amp; Start
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        <li>
                          <Link
                            href="/contact"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="chat" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Contact Us</span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            href="/estimate-project"
                            className="group flex items-center gap-2.5 text-sm text-[#6B7280] transition hover:text-[#222222]"
                          >
                            <PackIcon name="calc" size={20} variant="tile" className="rounded-md transition-transform group-hover:scale-110" />
                            <span>Estimate Your Project</span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-50 p-5 ring-1 ring-zinc-200/70">
                    <h4 className="text-sm font-bold text-[#222222]">
                      Startup India &amp; Startup UP Recognized
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                      NodeX Systems Private Limited — Bareilly, Uttar Pradesh.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                    >
                      Talk to Our Team <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer (Radix Sheet) */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent className="lg:hidden">
          <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
          <div className="mb-4 pr-8">
            <NodeXLogo />
          </div>
          <div className="space-y-2">
            <Link
              href="/"
              className="block rounded-xl px-3 py-2.5 text-sm font-bold text-[#222222] hover:bg-zinc-50"
            >
              Home
            </Link>

            {/* Services Accordion */}
            <div className="rounded-xl border border-zinc-100">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(
                    mobileExpanded === "services" ? null : "services"
                  )
                }
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-[#222222]"
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition",
                    mobileExpanded === "services" && "rotate-180"
                  )}
                />
              </button>
              {mobileExpanded === "services" && (
                <div className="space-y-3 border-t border-zinc-100 px-3 py-3">
                  {navConfig.servicesColumns.map((col) => (
                    <div key={col.title}>
                      <p className="text-xs font-bold uppercase text-[#E03A2F]">
                        {col.title}
                      </p>
                      <ul className="mt-1.5 space-y-1.5">
                        {col.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block py-1 text-xs font-medium text-[#6B7280]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Industry Accordion */}
            <div className="rounded-xl border border-zinc-100">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "industry" ? null : "industry")
                }
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-[#222222]"
              >
                <span>Industries</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition",
                    mobileExpanded === "industry" && "rotate-180"
                  )}
                />
              </button>
              {mobileExpanded === "industry" && (
                <div className="grid grid-cols-1 gap-1 border-t border-zinc-100 px-3 py-2.5">
                  {navConfig.industries.map((ind) => (
                    <Link
                      key={ind.href}
                      href={ind.href}
                      className="block py-1 text-xs font-medium text-[#6B7280]"
                    >
                      {ind.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Solution Accordion */}
            <div className="rounded-xl border border-zinc-100">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "solution" ? null : "solution")
                }
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-[#222222]"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition",
                    mobileExpanded === "solution" && "rotate-180"
                  )}
                />
              </button>
              {mobileExpanded === "solution" && (
                <div className="space-y-1 border-t border-zinc-100 px-3 py-2.5">
                  {navConfig.solutions.map((sol) => (
                    <Link
                      key={sol.href}
                      href={sol.href}
                      className="block py-1 text-xs font-medium text-[#6B7280]"
                    >
                      {sol.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Resources Accordion */}
            <div className="rounded-xl border border-zinc-100">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "resources" ? null : "resources")
                }
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-[#222222]"
              >
                <span>Resources</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition",
                    mobileExpanded === "resources" && "rotate-180"
                  )}
                />
              </button>
              {mobileExpanded === "resources" && (
                <div className="space-y-1 border-t border-zinc-100 px-3 py-2.5">
                  {navConfig.resources.map((res) => (
                    <Link
                      key={res.href}
                      href={res.href}
                      className="block py-1 text-xs font-medium text-[#6B7280]"
                    >
                      {res.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Company Accordion */}
            <div className="rounded-xl border border-zinc-100">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === "company" ? null : "company")
                }
                className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-bold text-[#222222]"
              >
                <span>Company</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition",
                    mobileExpanded === "company" && "rotate-180"
                  )}
                />
              </button>
              {mobileExpanded === "company" && (
                <div className="space-y-1 border-t border-zinc-100 px-3 py-2.5">
                  {navConfig.company.map((comp) => (
                    <Link
                      key={comp.href}
                      href={comp.href}
                      className="block py-1 text-xs font-medium text-[#6B7280]"
                    >
                      {comp.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4">
              <Link
                href="/estimate-project"
                className="btn-rainbow-border flex w-full justify-center"
              >
                <span className="w-full justify-center">
                  Estimate Your Project
                </span>
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
