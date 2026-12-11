"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuoteModal } from "@/components/providers/QuoteModalProvider";
import { PackIcon } from "@/components/ui/PackIcon";
import { siteConfig } from "@/data/siteConfig";

export function FloatingWidgets() {
  const { openQuoteModal } = useQuoteModal();
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Bottom-right stack: Scroll-to-top + Chat bubble */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              className="w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <PackIcon name="chat" size={28} variant="tile" className="rounded-lg" />
                  <div>
                    <p className="text-sm font-bold text-[#222222]">
                      NodeX Engineering Desk
                    </p>
                    <p className="text-[11px] font-medium text-emerald-600">
                      Typically replies in &lt; 1 hour
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close quick chat"
                  className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-[#222222]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">
                Need a quick estimate for a website, mobile app, QR system, or AI workflow? Start a chat or request a formal quote.
              </p>
              <div className="mt-3.5 flex flex-col gap-2">
                <a
                  href={`${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                    "Hi NodeX Systems, I would like to discuss a software project."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <Send className="h-3.5 w-3.5" />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setChatOpen(false);
                    openQuoteModal(undefined, "chat-widget");
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#222222] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#E03A2F]"
                >
                  Open Quote Form
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#222222] text-white shadow-lg ring-2 ring-white transition hover:bg-[#E03A2F]"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Open NodeX WhatsApp & quick chat"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-2 ring-white transition hover:scale-105 hover:bg-[#1ebe5d]"
        >
          {chatOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6 fill-current"
              aria-hidden="true"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.12c-.25.7-1.43 1.34-1.98 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.28-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.07.12.07.7-.18 1.4Z" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
