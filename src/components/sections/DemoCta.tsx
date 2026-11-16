"use client";

import { useState } from "react";
import { cta, contact } from "@/content/site";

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
      setState("sent");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(contact.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setState(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setState("error");
    }
  }

  const field = "mt-1.5 block w-full rounded-[var(--radius-sm)] border border-[#7b8a88] bg-white px-3.5 py-3 text-[var(--text)] placeholder:text-[#6b7876] focus-visible:outline-[3px]";
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-1 text-sm text-[#9b2c1f]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative overflow-hidden bg-[var(--bg)] px-[var(--page-gutter)] py-[var(--section-gap)]">
      <div className="mx-auto grid max-w-[var(--content-max)] gap-12 md:grid-cols-2 md:gap-20">
        <div className="reveal">
          <h2 id="demo-title" className="type-h1 max-w-[12ch]">{cta.title}</h2>
          <p className="type-lead mt-6 max-w-[30rem] text-[var(--text-muted)]">{cta.lead}</p>
          <dl className="mt-10 space-y-3 text-[var(--text-muted)]">
            <div className="flex gap-3"><dt className="w-24 font-semibold text-[var(--text)]">Email</dt><dd><a className="text-[var(--accent-text)] underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div className="flex gap-3"><dt className="w-24 font-semibold text-[var(--text)]">Phone</dt><dd><a className="text-[var(--accent-text)] underline underline-offset-4" href={contact.phoneLink}>{contact.phone}</a></dd></div>
            <div className="flex gap-3"><dt className="w-24 font-semibold text-[var(--text)]">WhatsApp</dt><dd><a className="text-[var(--accent-text)] underline underline-offset-4" href={contact.whatsappLink}>{contact.whatsapp}</a></dd></div>
          </dl>
          <a href="#features" className="btn btn-ghost mt-8 -ml-4">{cta.secondary}</a>
        </div>

        <div className="card p-6 md:p-10">
          {state === "sent" ? (
            <p role="status" className="type-lead">{cta.form.sent}</p>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-5" aria-describedby={state === "error" ? "form-error" : undefined}>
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
              <div className="grid gap-5 sm:grid-cols-2">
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
                <textarea id="message" name="message" rows={3} className={field} />
              </div>
              {state === "error" && (
                <p id="form-error" role="alert" className="text-sm text-[#9b2c1f]">{cta.form.error}</p>
              )}
              <button type="submit" className="btn btn-primary w-full" disabled={state === "sending"}>
                {state === "sending" ? cta.form.sending : cta.form.submit}
              </button>
              <p className="text-sm text-[var(--text-muted)]">
                We use these details only to arrange your demo. Please don&apos;t include patient information. See our{" "}
                <a href="/privacy/" className="text-[var(--accent-text)] underline underline-offset-4">privacy policy</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
