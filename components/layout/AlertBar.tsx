"use client";

import { useSyncExternalStore } from "react";
import { ShieldAlert, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const STORAGE_KEY = "nodex_alert_dismissed_v1";
const CHANGE_EVENT = "nodex-alert-change";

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
    return !sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

function getServerSnapshot() {
  return false;
}

export function AlertBar() {
  const visible = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  if (!visible) return null;

  return (
    <div className="relative z-40 bg-[#E03A2F] px-4 py-2 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-7 text-center text-xs font-semibold sm:text-[13px]">
        <ShieldAlert className="h-4 w-4 shrink-0 text-[#FAD200]" />
        <span>{siteConfig.alertBanner}</span>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss official notice"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
