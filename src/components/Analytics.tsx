"use client";

import { useEffect, useState } from "react";
import { CONSENT_EVENT, readConsent, saveConsent, startAnalytics, stopAnalytics, trackEvent, type Consent } from "@/lib/analytics";

/**
 * Cookie choice banner plus Google Analytics loader. Nothing is sent to Google until the visitor accepts.
 * Also records the main call-to-action clicks, so the page components need no changes.
 */
export function Analytics() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);
  const [reopen, setReopen] = useState(false);

  useEffect(() => {
    const sync = () => {
      const c = readConsent();
      setConsent(c);
      setReopen(false);
      setReady(true);
      if (c === "granted") startAnalytics();
      else if (c === "denied") stopAnalytics();
    };
    const first = setTimeout(sync, 0);
    const open = () => setReopen(true);
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener("ppms-open-cookie-settings", open);
    return () => {
      clearTimeout(first);
      window.removeEventListener(CONSENT_EVENT, sync);
      window.removeEventListener("ppms-open-cookie-settings", open);
    };
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!href) return;
      if (href === "/#demo" || href === "#demo") trackEvent("website_demo_clicked", { page: window.location.pathname });
      else if (href.endsWith("/login")) trackEvent("website_signin_clicked", { page: window.location.pathname });
      else if (href.startsWith("https://wa.me/")) trackEvent("website_whatsapp_clicked", { page: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!ready || (consent && !reopen)) return null;

  return (
    <div role="region" aria-label="Analytics cookies" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-[var(--radius-md)] border border-[var(--line)] bg-white p-4 text-sm text-[var(--text)] shadow-[var(--shadow-lg)] sm:left-auto sm:right-4 sm:bottom-4">
      <p>
        We would like to use Google Analytics cookies to count visits and see which pages help. They stay off unless you accept. See our{" "}
        <a href="/legal/cookies/" className="text-[var(--accent-text)] underline underline-offset-4">cookie policy</a>.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary !min-h-10 !px-4 !text-sm" onClick={() => saveConsent("granted")}>Accept analytics</button>
        <button type="button" className="btn btn-secondary !min-h-10 !px-4 !text-sm" onClick={() => saveConsent("denied")}>Decline</button>
      </div>
    </div>
  );
}

/** Footer link that lets a visitor change their choice. */
export function CookieSettingsButton() {
  return (
    <button type="button" className="underline-offset-4 hover:text-[#f0fdfa] hover:underline" onClick={() => window.dispatchEvent(new Event("ppms-open-cookie-settings"))}>
      Cookie settings
    </button>
  );
}
