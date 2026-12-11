"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";

const CONSENT_KEY = "nodex_cookie_consent_v1";
const CHANGE_EVENT = "nodex-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  try {
    return !localStorage.getItem(CONSENT_KEY);
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function CookieBanner() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const choose = (value: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-20 left-4 right-4 z-40 mx-auto max-w-xl rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl sm:bottom-4 sm:left-6 sm:right-auto"
    >
      <p className="text-xs leading-relaxed text-[#6B7280]">
        We use essential cookies for security and optional analytics to improve{" "}
        <span className="font-semibold text-[#222222]">www.nodexsystems.live</span>. Read our{" "}
        <Link href="/privacy-policy" className="font-semibold text-[#E03A2F] underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="rounded-lg bg-[#222222] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#E03A2F]"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => choose("essential")}
          className="rounded-lg border border-zinc-200 px-4 py-1.5 text-xs font-semibold text-[#222222] transition hover:bg-zinc-50"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
