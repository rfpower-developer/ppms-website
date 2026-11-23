import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Daylight";
import { Picture } from "@/components/Picture";
import { why } from "@/content/why";
import { cta } from "@/content/site";

export const metadata: Metadata = {
  title: why.title,
  description: why.description,
  alternates: { canonical: "/why-ppms/" },
  openGraph: { title: `${why.title} · PPMS`, description: why.description, url: "/why-ppms/" },
};

export default function WhyPpms() {
  const [lead, ...rest] = why.paragraphs;
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header daylight />
      <main id="main">
        {/* Opening: the PPMS app's sidebar green, with the optical atmosphere behind */}
        <section
          data-theme="optical"
          className="relative overflow-hidden px-[var(--page-gutter)] pb-20 pt-36 md:pb-28 md:pt-44"
          style={{ background: "linear-gradient(172deg, #0c403c 0%, #0a3532 42%, #06231f 100%)" }}
        >
          <Picture name="atmosphere" alt="" sizes="100vw" className="pointer-events-none absolute inset-0" imgClassName="h-full w-full object-cover opacity-25 mix-blend-screen" />
          <div className="relative mx-auto max-w-[46rem]">
            <h1 className="type-display text-[#f0fdfa]">{why.title}</h1>
            <p className="mt-10 font-[family-name:var(--font-sora)] text-[clamp(1.25rem,2.1vw,1.65rem)] font-medium leading-[1.45] tracking-[-0.015em] text-[#d1ece7]">
              {lead.text}
            </p>
          </div>
        </section>

        {/* The narrative, in order and unedited */}
        <article className="bg-[var(--bg)] px-[var(--page-gutter)] py-20 md:py-28">
          <div className="mx-auto max-w-[40rem]">
            {rest.map((p, i) =>
              p.kind === "statement" ? (
                <p
                  key={i}
                  className="my-14 border-l-2 border-[var(--accent)] pl-6 font-[family-name:var(--font-sora)] text-[clamp(1.5rem,2.8vw,2.15rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--heading)] md:-ml-8 md:pl-8"
                >
                  {p.text}
                </p>
              ) : (
                <p key={i} className="mt-7 text-[1.125rem] leading-[1.75] text-[var(--text)] first:mt-0 md:text-[1.1875rem]">
                  {p.text}
                </p>
              ),
            )}
          </div>
        </article>

        {/* Close */}
        <section className="bg-[var(--surface)] px-[var(--page-gutter)] py-16 md:py-20">
          <div className="mx-auto flex max-w-[40rem] flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <p className="font-[family-name:var(--font-sora)] text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-[var(--heading)]">{cta.title}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/#demo" className="btn btn-primary">{cta.primary}</Link>
              <Link href="/" className="btn btn-secondary">See how it works</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
