import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Daylight";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { Scorecard, PracticeSwot } from "@/components/why/WhyGraphics";
import { why, whyChapters, type WhyChapter } from "@/content/why";
import { cta } from "@/content/site";

export const metadata: Metadata = {
  title: why.title,
  description: why.description,
  alternates: { canonical: "/why-ppms/" },
  openGraph: { title: `${why.title} · PPMS`, description: why.description, url: "/why-ppms/" },
};

const graphics = { scorecard: Scorecard, swot: PracticeSwot };

/** Chapter label above each beat of the story. */
function Marker({ c, light = false }: { c: WhyChapter; light?: boolean }) {
  return <p className={`text-sm font-semibold ${light ? "text-[#99f6e4]" : "text-[var(--accent-text)]"}`}>{c.label}</p>;
}

function Paragraph({ i, light = false }: { i: number; light?: boolean }) {
  const p = why.paragraphs[i];
  if (p.kind === "statement")
    return (
      <p
        className={`my-12 border-l-2 pl-6 font-[family-name:var(--font-sora)] text-[clamp(1.5rem,2.8vw,2.15rem)] font-semibold leading-[1.2] tracking-[-0.03em] md:-ml-8 md:pl-8 ${
          light ? "border-[#5eead4] text-[#f0fdfa]" : "border-[var(--accent)] text-[var(--heading)]"
        }`}
      >
        {p.text}
      </p>
    );
  return <p className={`mt-7 text-[1.125rem] leading-[1.75] md:text-[1.1875rem] ${light ? "text-[#d1ece7]" : "text-[var(--text)]"}`}>{p.text}</p>;
}

/** Full-bleed photograph with its caption. 16:9 on desktop, a 4:5 crop on phones. */
function Photo({ photo }: { photo: NonNullable<WhyChapter["photo"]> }) {
  return (
    <figure className="reveal relative">
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-[16/8]">
        <Picture
          name={photo.name}
          alt={photo.alt}
          sizes="100vw"
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover"
          style={{ objectPosition: photo.position }}
        />
        <div aria-hidden="true" className="grain absolute inset-0" />
      </div>
      <figcaption className="mx-auto max-w-[40rem] px-[var(--page-gutter)] pt-3 text-sm text-[var(--text-muted)] md:px-0">{photo.caption}</figcaption>
    </figure>
  );
}

export default function WhyPpms() {
  const [first, ...rest] = whyChapters;
  const last = rest.pop()!;

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header daylight darkHero="why-hero" />
      <main id="main">
        {/* 01 · Opening over the Bengaluru traffic photograph */}
        <section id="why-hero" data-theme="optical" className="relative isolate overflow-hidden bg-[#06231f]">
          <div className="absolute inset-0 -z-10">
            <Picture
              name={first.photo!.name}
              alt=""
              sizes="100vw"
              priority
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover"
              style={{ objectPosition: first.photo!.position }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,35,31,.55)_0%,rgba(6,35,31,.9)_45%,rgba(6,35,31,.96)_100%)] md:bg-[linear-gradient(90deg,rgba(6,35,31,.94)_0%,rgba(6,35,31,.82)_45%,rgba(6,35,31,.35)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: "linear-gradient(0deg, #06231f, transparent)" }} />
          </div>
          <div className="mx-auto max-w-[var(--content-max)] px-[var(--page-gutter)] pb-20 pt-36 md:pb-28 md:pt-48">
            <div className="max-w-[44rem]">
              <h1 className="type-display text-[#f0fdfa]">{why.title}</h1>
              <div className="mt-10">
                <Marker c={first} light />
              </div>
              <p className="mt-5 font-[family-name:var(--font-sora)] text-[clamp(1.2rem,2vw,1.55rem)] font-medium leading-[1.5] tracking-[-0.015em] text-[#e6f5f2]">
                {why.paragraphs[first.paras[0]].text}
              </p>
              <p className="mt-8 text-sm text-[#9dc4be]">{first.photo!.caption}</p>
              <span role="img" aria-label={first.photo!.alt} />
            </div>
          </div>
        </section>

        {/* 02–08 · The narrative, unedited, with its photographs and graphics */}
        <div className="bg-[var(--bg)]">
          {rest.map((c) => {
            const G = c.graphic ? graphics[c.graphic] : null;
            const text = (
              <div className="mx-auto max-w-[40rem] px-[var(--page-gutter)] md:px-0">
                <Marker c={c} />
                {c.paras.map((i) => (
                  <Paragraph key={i} i={i} />
                ))}
              </div>
            );
            return (
              <section key={c.n} aria-label={c.label} className={c.photo?.dark ? "bg-[#06231f] py-0" : "py-16 md:py-20"}>
                {c.photo?.dark ? (
                  // Dark chapters: photo first, then the text on the dark green
                  <div data-theme="optical">
                    <Photo photo={c.photo} />
                    <div className="mx-auto max-w-[40rem] px-[var(--page-gutter)] py-16 md:px-0 md:py-20">
                      <Marker c={c} light />
                      {c.paras.map((i) => (
                        <Paragraph key={i} i={i} light />
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {c.photo?.before && <div className="mb-12">{<Photo photo={c.photo} />}</div>}
                    {c.photo && !c.photo.before ? (
                      <>
                        <div className="mx-auto max-w-[40rem] px-[var(--page-gutter)] md:px-0">
                          <Marker c={c} />
                          <Paragraph i={c.paras[0]} />
                        </div>
                        <div className="my-12">
                          <Photo photo={c.photo} />
                        </div>
                        <div className="mx-auto max-w-[40rem] px-[var(--page-gutter)] md:px-0">
                          {c.paras.slice(1).map((i) => (
                            <Paragraph key={i} i={i} />
                          ))}
                        </div>
                      </>
                    ) : (
                      text
                    )}
                    {G && (
                      <div className="reveal mx-auto max-w-[40rem] px-[var(--page-gutter)] md:px-0">
                        <G />
                        <p className="-mt-10 mb-4 text-sm text-[var(--text-muted)]">{c.graphicCaption}</p>
                      </div>
                    )}
                  </>
                )}
              </section>
            );
          })}
        </div>

        {/* 09 · Closing over the sunrise workspace */}
        <section data-theme="optical" aria-label={last.label} className="relative isolate overflow-hidden bg-[#06231f]">
          <div className="absolute inset-0 -z-10">
            <Picture name={last.photo!.name} alt={last.photo!.alt} sizes="100vw" className="absolute inset-0" imgClassName="h-full w-full object-cover" style={{ objectPosition: last.photo!.position }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(270deg, rgba(6,35,31,.95) 0%, rgba(6,35,31,.85) 50%, rgba(6,35,31,.3) 100%)" }} />
          </div>
          <div className="mx-auto flex max-w-[var(--content-max)] justify-end px-[var(--page-gutter)] py-24 md:py-36">
            <div className="max-w-[34rem]">
              <Marker c={last} light />
              {last.paras.map((i) => (
                <Paragraph key={i} i={i} light />
              ))}
              <p className="mt-2 text-sm text-[#9dc4be]">{last.photo!.caption}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/#demo" className="btn btn-primary">{cta.primary}</Link>
                <Link href="/" className="btn btn-secondary">See how it works</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
