"use client";

import { useState } from "react";
import { cta, contact, faq } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

type State = "idle" | "sending" | "sent" | "error";

export function DemoCta() {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) next.name = "Enter your name.";
    if (!String(data.get("clinic") || "").trim()) next.clinic = "Enter your clinic or hospital.";
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!phone && !email) next.phone = "Add a phone number or an email so we can reach you.";
    if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = "Check the email address.";
    setErrors(next);
    if (Object.keys(next).length) {
      (form.querySelector(`[name="${Object.keys(next)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }

    // TODO: set contact.formEndpoint in src/content/site.ts. Without it, the visitor's email app opens.
    if (!contact.formEndpoint) {
      const body = encodeURIComponent(Array.from(data.entries()).map(([k, v]) => `${k}: ${v}`).join("\n"));
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("PPMS demo request")}&body=${body}`;
      trackEvent("website_demo_submitted", { page: "/" });
      setState("sent");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(contact.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setState(res.ok ? "sent" : "error");
      if (res.ok) {
        trackEvent("website_demo_submitted", { page: "/" });
        form.reset();
      }
    } catch {
      setState("error");
    }
  }

  const field = "mt-1 block w-full rounded-[var(--radius-sm)] border border-[#64748b] bg-white px-3 py-2.5 text-[var(--text)] placeholder:text-[#6b7876] focus-visible:outline-[3px]";
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1 text-sm text-[#dc2626]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section aria-label="Questions and demo request" className="relative bg-[var(--bg)] px-[var(--page-gutter)] py-[var(--section-gap)] lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:py-8">
      <div className="mx-auto grid w-full max-w-[var(--content-max)] gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        {/* Questions */}
        <div id="faq" className="scroll-mt-24">
          <h2 id="faq-title" className="font-[family-name:var(--font-sora)] text-[clamp(1.6rem,2.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
            {faq.title}
          </h2>
          <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {faq.items.map((f) => (
              <details key={f.q} className="faq group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-3 font-semibold">
                  {f.q}
                  <span aria-hidden="true" className="relative block h-3.5 w-3.5 shrink-0">
                    <span className="absolute left-0 top-1/2 h-[1.5px] w-3.5 -translate-y-1/2 bg-[var(--accent-text)]" />
                    <span className="absolute left-1/2 top-0 h-3.5 w-[1.5px] -translate-x-1/2 bg-[var(--accent-text)] transition-transform duration-[var(--dur-standard)] group-open:scale-y-0" />
                  </span>
                </summary>
                <div className="faq-body">
                  <p className="max-w-[60ch] pb-4 text-[0.95rem] text-[var(--text-muted)]">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Demo request and contact */}
        <div id="demo" className="card scroll-mt-24 p-6 md:p-7">
          <h2 id="demo-title" className="font-[family-name:var(--font-sora)] text-[clamp(1.6rem,2.4vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
            {cta.title}
          </h2>
          <p className="mt-2 text-[var(--text-muted)]">{cta.lead}</p>
          {state === "sent" ? (
            <p role="status" className="type-lead mt-6">{cta.form.sent}</p>
          ) : (
            <form noValidate onSubmit={onSubmit} className="mt-4 grid gap-3" aria-describedby={state === "error" ? "form-error" : undefined}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-semibold">{cta.form.name}</label>
                  <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="clinic" className="text-sm font-semibold">{cta.form.clinic}</label>
                  <input id="clinic" name="clinic" autoComplete="organization" className={field} aria-invalid={!!errors.clinic} aria-describedby={errors.clinic ? "clinic-err" : undefined} />
                  {err("clinic")}
                </div>
                <div>
                  <label htmlFor="city" className="text-sm font-semibold">{cta.form.city}</label>
                  <input id="city" name="city" autoComplete="address-level2" className={field} />
                </div>
                <div>
                  <label htmlFor="doctors" className="text-sm font-semibold">{cta.form.doctors}</label>
                  <select id="doctors" name="doctors" className={field} defaultValue="">
                    <option value="" disabled>
                      Select
                    </option>
                    {cta.form.doctorsOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-semibold">{cta.form.phone}</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
                  {err("phone")}
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-semibold">{cta.form.email}</label>
                  <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                  {err("email")}
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-semibold">{cta.form.message}</label>
                <textarea id="message" name="message" rows={2} className={field} />
              </div>
              {state === "error" && (
                <p id="form-error" role="alert" className="text-sm text-[#dc2626]">{cta.form.error}</p>
              )}
              <button type="submit" className="btn btn-primary w-full" disabled={state === "sending"}>
                {state === "sending" ? cta.form.sending : cta.form.submit}
              </button>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                We use these details only to arrange your demo. Please don&apos;t include patient information. See our{" "}
                <a href="/legal/privacy" className="text-[var(--accent-text)] underline underline-offset-4">privacy policy</a>.
              </p>
            </form>
          )}
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--line)] pt-4 text-sm">
            <li><a className="text-[var(--accent-text)] underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a className="text-[var(--accent-text)] underline underline-offset-4" href={contact.phoneLink}>Call {contact.phone}</a></li>
            <li><a className="text-[var(--accent-text)] underline underline-offset-4" href={contact.whatsappLink}>WhatsApp</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
