import { doctor, clarity, security, faq, footer, site } from "@/content/site";

/** Content still in [brackets] is a placeholder and isn't rendered. */
const isPlaceholder = (v: string) => v.trim().startsWith("[");

export function DoctorSection() {
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="relative overflow-hidden bg-[var(--bg)] px-[var(--page-gutter)] pt-16 pb-[var(--section-gap)] md:pt-24">
      {/* Soft daylight falling across the section */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(255,241,206,.9), rgba(255,241,206,0))" }} />
      <div className="relative mx-auto grid max-w-[var(--content-max)] items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
        <figure className="reveal relative mx-auto w-full max-w-[26rem]">
          <div aria-hidden="true" className="absolute -inset-6 rounded-[36px] opacity-80 blur-2xl" style={{ background: "radial-gradient(60% 60% at 50% 40%, rgba(248,220,163,.75), rgba(184,141,88,.15) 70%, transparent)" }} />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] border border-white/80 shadow-[var(--shadow-lg)] ring-1 ring-[var(--accent)]/30">
            {/* Doctor photo: public/assets/doctor.jpg (4:5). Source: design/source-images/doctor-original.jpg */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={doctor.photo} alt={doctor.photoAlt} width={608} height={760} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <figcaption className="relative mt-5 text-center">
            <span className="block font-[family-name:var(--font-sora)] text-xl font-semibold tracking-tight">{doctor.name}</span>
            <span className="block text-sm text-[var(--text-muted)]">{doctor.qualification}</span>
            <span className="block text-sm text-[var(--text-muted)]">{doctor.registration}</span>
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
          {/* TODO: replace with the doctor's approved quote */}
          <blockquote className="mt-10 max-w-[38rem] border-l-2 border-[var(--accent)] pl-6">
            <p className="font-[family-name:var(--font-sora)] text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug tracking-tight">
              “{doctor.quote}”
            </p>
            <footer className="mt-4 text-sm text-[var(--text-muted)]">
              {doctor.name}, {doctor.role}
            </footer>
          </blockquote>
          <div className="mt-8 max-w-[38rem] space-y-3 text-[var(--text-muted)]">
            {doctor.story.filter((p) => !isPlaceholder(p)).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid max-w-[38rem] gap-3 sm:grid-cols-3">
            {clarity.points.map((p) => (
              <li key={p} className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-sm font-medium">
                {p}
              </li>
            ))}
          </ul>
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

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-[var(--bg)] px-[var(--page-gutter)] py-[var(--section-gap)]">
      <div className="mx-auto grid max-w-[var(--content-max)] gap-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="faq-title" className="type-h2 reveal max-w-[12ch]">{faq.title}</h2>
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {faq.items.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-semibold">
                {f.q}
                <span aria-hidden="true" className="relative block h-4 w-4 shrink-0">
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-[var(--accent-text)]" />
                  <span className="absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 bg-[var(--accent-text)] transition-transform duration-[var(--dur-standard)] group-open:scale-y-0" />
                </span>
              </summary>
              <div className="faq-body">
                <p className="max-w-[60ch] pb-6 text-[var(--text-muted)]">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#101c2a] px-[var(--page-gutter)] py-14 text-[#a9bac6]" data-theme="optical">
      <div className="mx-auto flex max-w-[var(--content-max)] flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-tight text-[#edf3f5]">PPMS</p>
          <p className="mt-2 max-w-[28rem] text-sm">{footer.tagline}</p>
          <p className="mt-1 text-sm">{footer.company}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm md:items-end">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.links.map((l) => (
              <a key={l.label} href={l.href} className="underline-offset-4 hover:text-[#edf3f5] hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
          <p>{footer.legal}</p>
          <p className="sr-only">{site.fullName}</p>
        </div>
      </div>
    </footer>
  );
}
