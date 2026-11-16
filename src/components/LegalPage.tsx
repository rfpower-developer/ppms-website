import Link from "next/link";
import type { Block, LegalDoc } from "@/content/legal";
import { legalDocs } from "@/content/legal";
import { Header } from "./Header";
import { Footer } from "./sections/Daylight";

/** Renders inline [text](url) links inside a plain string. */
function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const external = /^https?:/.test(m[2]);
    parts.push(
      <a
        key={m.index}
        href={m[2]}
        className="text-[var(--accent-text)] underline underline-offset-4 hover:text-[var(--accent-hover)]"
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
      >
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        typeof b === "string" ? (
          <p key={i} className="mt-4">
            <Inline text={b} />
          </p>
        ) : (
          <ul key={i} className="mt-4 space-y-2">
            {b.list.map((li) => (
              <li key={li} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>
                  <Inline text={li} />
                </span>
              </li>
            ))}
          </ul>
        ),
      )}
    </>
  );
}

const slugId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const others = Object.values(legalDocs).filter((d) => d.slug !== doc.slug);
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header daylight />
      <main id="main" className="bg-[var(--bg)] px-[var(--page-gutter)] pb-[var(--section-gap)] pt-32">
        <div className="mx-auto grid max-w-[var(--content-max)] gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="On this page" className="hidden lg:block">
              <p className="type-label text-[var(--text-muted)]">On this page</p>
              <ul className="mt-3 space-y-2 text-sm">
                {doc.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugId(s.heading)}`} className="text-[var(--text-muted)] hover:text-[var(--text)] hover:underline underline-offset-4">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-[44rem] text-[1.0625rem] leading-relaxed">
            <p className="type-label text-[var(--accent-text)]">Legal</p>
            <h1 className="type-h1 mt-3">{doc.title}</h1>
            <p className="mt-4 text-sm text-[var(--text-muted)]">Last updated: {doc.updated}</p>
            <div className="mt-6 text-[var(--text)]">
              <Blocks blocks={doc.intro} />
            </div>
            {doc.sections.map((s) => (
              <section key={s.heading} aria-labelledby={slugId(s.heading)} className="mt-12 scroll-mt-28">
                <h2 id={slugId(s.heading)} className="font-[family-name:var(--font-sora)] text-[1.5rem] font-semibold tracking-[-0.025em]">
                  {s.heading}
                </h2>
                <div className="text-[var(--text)]">
                  <Blocks blocks={s.blocks} />
                </div>
              </section>
            ))}
            <nav aria-label="Other policies" className="mt-16 flex flex-wrap gap-3 border-t border-[var(--line)] pt-8">
              {others.map((d) => (
                <a key={d.slug} href={`/${d.slug}/`} className="btn btn-secondary">
                  {d.title}
                </a>
              ))}
              <Link href="/" className="btn btn-ghost">Back to PPMS</Link>
            </nav>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
