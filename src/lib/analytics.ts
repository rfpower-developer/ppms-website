/**
 * Google Analytics 4 for the PPMS website, loaded only after the visitor accepts analytics.
 * The measurement ID is public by design; NEXT_PUBLIC_GA_ID overrides it per environment.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-FG6QCE3T1X";
export const CONSENT_KEY = "ppms_site_consent";
export const CONSENT_EVENT = "ppms-consent-change";

export type Consent = "granted" | "denied" | null;

type GtagWindow = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>;
const gw = () => window as unknown as GtagWindow;

export function readConsent(): Consent {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: "granted" | "denied") {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: the choice lasts for this page view only */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

let started = false;

export function startAnalytics() {
  const w = gw();
  w[`ga-disable-${GA_ID}`] = false;
  if (started) return;
  started = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () {
    // gtag.js requires the real `arguments` object, not an array.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

export function stopAnalytics() {
  gw()[`ga-disable-${GA_ID}`] = true;
  // Remove the cookies GA set on this site.
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [host, `.${host}`, parts.length > 2 ? `.${parts.slice(-2).join(".")}` : ""];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
  }
}

/** Sends an event only if the visitor has accepted analytics. Names are lower_snake_case. */
export function trackEvent(name: string, params?: Record<string, string>) {
  if (readConsent() !== "granted") return;
  const w = gw();
  w.gtag?.("event", name, params);
}
