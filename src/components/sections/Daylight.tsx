import { doctor, clarity, security, footer, contact, site } from "@/content/site";
import { CookieSettingsButton } from "@/components/Analytics";

/** Content still in [brackets] is a placeholder and isn't rendered. */
const isPlaceholder = (v: string) => v.trim().startsWith("[");

export function DoctorSection() {
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="relative overflow-hidden bg-[var(--bg)] px-[var(--page-gutter)] pt-16 pb-[var(--section-gap)] md:pt-24">
      {/* Soft daylight falling across the section */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(204,251,241,.9), rgba(204,251,241,0))" }} />
      <div className="relative mx-auto grid max-w-[var(--content-max)] items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
        <figure className="reveal relative mx-auto w-full max-w-[15rem] md:max-w-[26rem]">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[36px] opacity-80 blur-2xl" style={{ background: "radial-gradient(60% 60% at 50% 40%, rgba(153,246,228,.6), rgba(13,148,136,.12) 70%, transparent)" }} />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] border border-white/80 shadow-[var(--shadow-lg)] ring-1 ring-[var(--accent)]/30">
            {/* Doctor photo: public/assets/doctor.jpg (4:5). Source: design/source-images/doctor-original.jpg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={doctor.photo} alt={doctor.photoAlt} width={608} height={760} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <figcaption className="relative mt-5 text-center">
            <span className="block font-[family-name:var(--font-sora)] text-xl font-semibold tracking-tight">{doctor.name}</span>
            <span className="block text-sm text-[var(--text-muted)]">{doctor.qualification}</span>
            <span className="block text-sm text-[var(--text-muted)]">{doctor.registration}</span>
            <span className="block text-sm text-[var(--text-muted)]">{doctor.role}</span>
            {!isPlaceholder(doctor.clinic) && (
              <span className="block text-sm text-[var(--text-muted)]">
                {doctor.clinic}
                {!isPlaceholder(doctor.city) && `, ${doctor.city}`}
              </span>
            )}
          </figcaption>
        </figure>

        <div className="reveal">
          <p className="type-label text-[var(--accent-text)]">{clarity.kicker}</p>
          <h2 id="doctor-title" className="type-h1 mt-3 max-w-[14ch]">{clarity.title}</h2>
          <p className="type-lead mt-6 max-w-[38rem] text-[var(--text-muted)]">{clarity.lead}</p>
          {/* The quote shows only once the doctor's own words replace the [placeholder] in src/content/site.ts. */}
          {!isPlaceholder(doctor.quote) && (
            <blockquote className="mt-10 max-w-[38rem] border-l-2 border-[var(--accent)] pl-6">
              <p className="font-[family-name:var(--font-sora)] text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug tracking-tight">“{doctor.quote}”</p>
              <footer className="mt-4 text-sm text-[var(--text-muted)]">
                {doctor.name}, {doctor.role}
              </footer>
            </blockquote>
          )}
        </div>
      </div>
    </section>
  );
}

export function SecuritySection() {
  return (
    <section id="security" aria-labelledby="security-title" className="bg-[var(--surface)] px-[var(--page-gutter)] py-[var(--section-gap)]">
      <div className="mx-auto max-w-[var(--content-max)]">
        <div className="reveal max-w-[44rem]">
          <p className="type-label text-[var(--accent-text)]">Security and privacy</p>
          <h2 id="security-title" className="type-h2 mt-3">{security.title}</h2>
          <p className="type-lead mt-5 text-[var(--text-muted)]">{security.lead}</p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {security.items.map((it) => (
            <li key={it.title} className="bg-[var(--surface-raised)] p-6 md:p-8">
              <h3 className="font-semibold">{it.title}</h3>
              <p className="mt-2 text-[0.95rem] text-[var(--text-muted)]">{it.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#06231f] px-[var(--page-gutter)] py-12 text-[#9dc4be]" data-theme="optical">
      <div className="mx-auto flex max-w-[var(--content-max)] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="text-sm">
          <p className="flex items-center gap-3 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-tight text-[#f0fdfa]">
            <span
              aria-hidden="true"
              className="block h-12 w-12 shrink-0 bg-current"
              style={{ mask: "url(/assets/logo-mark.png) center / contain no-repeat", WebkitMask: "url(/assets/logo-mark.png) center / contain no-repeat" }}
            />
            PPMS
          </p>
          <p className="mt-2">{footer.title}</p>
          <p className="mt-1">{footer.designedBy}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            <a className="hover:text-[#f0fdfa] hover:underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="hover:text-[#f0fdfa] hover:underline underline-offset-4" href={contact.phoneLink}>{contact.phone}</a>
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm md:items-end">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.links.map((l) => (
              <a key={l.label} href={l.href} className="underline-offset-4 hover:text-[#f0fdfa] hover:underline">
                {l.label}
              </a>
            ))}
            <CookieSettingsButton />
          </nav>
          <a href={site.companyUrl} className="group flex items-center gap-3 underline-offset-4 hover:text-[#f0fdfa]">
            {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo, no optimisation needed */}
            <img src="/assets/rapdfly-logo.png" alt="" width={32} height={32} className="h-8 w-8 rounded-[4px]" />
            <span className="group-hover:underline">{footer.company}</span>
          </a>
          <p>{footer.legal}</p>
        </div>
      </div>
    </footer>
  );
}
