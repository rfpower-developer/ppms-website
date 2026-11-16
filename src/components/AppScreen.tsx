/**
 * PPMS interface mockups, built in HTML so they stay sharp and editable.
 * All data is sample data.
 * TODO: replace with real PPMS screenshots when available (keep the same 16:10 frame).
 */
import type { CSSProperties } from "react";

export type ScreenKind = "registration" | "queue" | "emr" | "billing" | "investigations" | "analytics";

const muted = "#596967";
const line = "#e2e8f0";
const bronze = "#0f5a4f"; // PPMS app accent (deep teal-green)

/** Mirrors the real PPMS layout (ppmsai.com): deep-green gradient sidebar, light content area, top search. */
function Shell({ title, children, tab }: { title: string; children: React.ReactNode; tab: string }) {
  const navItems = ["Dashboard", "OPD", "Appointments", "Follow Ups", "Patient Library", "Hospital Manager", "Analytics"];
  return (
    <div
      style={{ background: "#f8fafc", color: "#111827", fontFamily: "var(--font-plex), sans-serif" }}
      className="flex h-full w-full overflow-hidden text-[10px] leading-snug"
    >
      <aside
        aria-hidden="true"
        className="flex w-[118px] shrink-0 flex-col gap-0.5 px-2 py-2.5"
        style={{ background: "linear-gradient(172deg, #0c403c 0%, #0a3532 42%, #06231f 100%)", color: "#9dc4be" }}
      >
        <div className="mb-2 flex items-center gap-1.5 px-1">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-white/15 text-[9px] font-semibold text-white">P</span>
          <span className="font-semibold text-white" style={{ fontFamily: "var(--font-sora)", fontSize: 11 }}>PPMS</span>
        </div>
        {navItems.map((t) => (
          <span
            key={t}
            className="truncate rounded-md px-1.5 py-1"
            style={t === tab ? { background: "rgba(255,255,255,.12)", color: "#fff", fontWeight: 600 } : undefined}
          >
            {t}
          </span>
        ))}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b bg-white px-3 py-1.5" style={{ borderColor: line }}>
          <span className="flex-1 truncate rounded-md border px-2 py-1" style={{ borderColor: line, color: muted }}>
            Search patients, visits, complaints or diagnoses…
          </span>
          <span className="whitespace-nowrap" style={{ color: muted }}>Sample data</span>
        </div>
        <div className="px-3 pt-2 pb-1 font-semibold" style={{ fontSize: 12 }}>{title}</div>
        <div className="min-h-0 flex-1 px-3 pb-3">{children}</div>
      </div>
    </div>
  );
}

const cell: CSSProperties = { borderBottom: `1px solid ${line}`, padding: "4px 6px", textAlign: "left" };

function Registration() {
  const complaints = ["Blurred vision", "Floaters", "Eye pain", "Redness", "Watering", "Photophobia", "Halos around lights"];
  const visit = ["General OPD", "Follow-up", "Pre-op", "Post-op review"];
  return (
    <Shell title="New encounter" tab="Appointments">
      <div className="flex h-full flex-col gap-1.5">
        <div className="rounded-md border bg-white p-2" style={{ borderColor: line }}>
          <div className="mb-1 font-semibold">1 · Patient details</div>
          <div className="flex items-center gap-2 rounded border px-2 py-1" style={{ borderColor: line }}>
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#e6f0ee] font-semibold" style={{ color: bronze }}>S</span>
            <span className="font-medium">Sample Patient</span>
            <span style={{ color: muted }}>PPMS-0006 · 58y F</span>
          </div>
        </div>
        <div className="flex-1 rounded-md border bg-white p-2" style={{ borderColor: line }}>
          <div className="mb-1 font-semibold">2 · Appointment details</div>
          <div className="mb-1.5 flex flex-wrap gap-1">
            {visit.map((v, i) => (
              <span key={v} className="rounded-full border px-2 py-0.5" style={i === 0 ? { background: bronze, color: "#fff", borderColor: bronze } : { borderColor: line, color: muted }}>{v}</span>
            ))}
          </div>
          <div className="mb-1 flex items-center gap-1.5">
            <span className="font-semibold" style={{ color: muted }}>Chief complaint</span>
            {["RE", "LE", "OU"].map((e, i) => (
              <span key={e} className="rounded border px-1.5" style={i === 0 ? { borderColor: bronze, color: bronze, fontWeight: 600 } : { borderColor: line, color: muted }}>{e}</span>
            ))}
            <span style={{ color: muted }}>since 3 days</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {complaints.map((c, i) => (
              <span key={c} className="rounded-full border px-2 py-0.5" style={i < 2 ? { background: "#e6f0ee", borderColor: "#9dc4be", color: bronze, fontWeight: 600 } : { borderColor: line, color: muted }}>{c}</span>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-1.5">
          <span className="rounded-md border px-2.5 py-1 font-semibold" style={{ borderColor: line }}>Add to queue</span>
          <span className="rounded-md px-2.5 py-1 font-semibold text-white" style={{ background: bronze }}>Start encounter</span>
        </div>
      </div>
    </Shell>
  );
}

function Queue() {
  const stats: [string, string][] = [["Today's appointments", "24"], ["Waiting", "6"], ["In consultation", "2"], ["Completed", "14"]];
  const rows: [string, string, string][] = [
    ["Token 31", "Follow-up · RE", "Waiting"],
    ["Token 29", "Dilating · 12 min", "Dilating"],
    ["Token 30", "Refraction", "Optometrist"],
    ["Token 26", "Post-op review", "With doctor"],
  ];
  const tone: Record<string, CSSProperties> = {
    Waiting: { background: "#fef3c7", color: "#92400e" },
    Dilating: { background: "#e0f2fe", color: "#075985" },
    Optometrist: { background: "#ede9fe", color: "#5b21b6" },
    "With doctor": { background: "#dcfce7", color: "#166534" },
  };
  return (
    <Shell title="Today's appointment queue" tab="OPD">
      <div className="mb-1.5 grid grid-cols-4 gap-1.5">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded-md border bg-white p-1.5" style={{ borderColor: line }}>
            <div className="font-semibold tabular-nums" style={{ fontSize: 14 }}>{v}</div>
            <div className="truncate" style={{ color: muted }}>{k}</div>
          </div>
        ))}
      </div>
      <div className="rounded-md border bg-white" style={{ borderColor: line }}>
        {rows.map(([t, d, st]) => (
          <div key={t} className="flex items-center justify-between border-b px-2 py-1.5 last:border-0" style={{ borderColor: line }}>
            <span className="font-medium">{t}</span>
            <span style={{ color: muted }}>{d}</span>
            <span className="rounded-full px-2 py-0.5 font-semibold" style={tone[st]}>{st}</span>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function Emr() {
  const rows: [string, string, string][] = [
    ["UCVA", "6/18", "6/9"],
    ["BCVA", "6/6", "6/6"],
    ["Refraction", "−1.25 / −0.50 × 90", "−0.75 DS"],
    ["IOP (mmHg)", "14", "15"],
    ["Lens", "NS grade 2", "PCIOL in bag"],
    ["Fundus", "Cup–disc 0.3, macula normal", "Cup–disc 0.3"],
  ];
  return (
    <Shell title="Examination: Sample Patient, 58 F" tab="OPD">
      <div className="grid h-full grid-cols-[1.6fr_1fr] gap-2">
        <table className="w-full rounded-md border bg-white" style={{ borderColor: line, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ color: muted }}>
              <th style={cell}></th>
              <th style={cell}>Right eye (RE)</th>
              <th style={cell}>Left eye (LE)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, r, l]) => (
              <tr key={k}>
                <td style={{ ...cell, color: muted }}>{k}</td>
                <td style={{ ...cell, fontWeight: 500 }}>{r}</td>
                <td style={{ ...cell, fontWeight: 500 }}>{l}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col gap-2">
          <div className="rounded-md border bg-white p-2" style={{ borderColor: line }}>
            <div style={{ color: muted }}>Surgery, LE</div>
            <div className="font-medium">Phaco + PCIOL</div>
            <div style={{ color: muted }}>IOL: [Model], +21.5 D, in the bag</div>
          </div>
          <div className="rounded-md border bg-white p-2" style={{ borderColor: line }}>
            <div style={{ color: muted }}>Plan</div>
            <div className="font-medium">Review RE cataract in 3 months</div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Billing() {
  const stages = ["Consultation", "Billing", "Pharmacy", "Optical"];
  const items: [string, string][] = [
    ["Consultation, review", "₹ 500"],
    ["OCT macula, both eyes", "₹ 1,800"],
    ["Eye drops (2)", "₹ 640"],
    ["Spectacle lenses", "₹ 2,400"],
  ];
  return (
    <Shell title="Visit bill" tab="OPD">
      <div className="mb-2 flex items-center gap-1">
        {stages.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-1">
            <span
              className="flex-1 rounded px-1.5 py-1 text-center font-medium"
              style={i < 2 ? { background: "#e6f0ee", color: bronze } : { background: "#f1f5f9", color: muted }}
            >
              {s}
            </span>
            {i < stages.length - 1 && <span style={{ color: muted }}>›</span>}
          </div>
        ))}
      </div>
      <div className="rounded-md border bg-white p-2" style={{ borderColor: line }}>
        {items.map(([k, v]) => (
          <div key={k} className="flex justify-between border-b py-1" style={{ borderColor: line }}>
            <span>{k}</span>
            <span className="font-medium tabular-nums">{v}</span>
          </div>
        ))}
        <div className="flex justify-between pt-1.5 font-semibold" style={{ fontSize: 12 }}>
          <span>Total</span>
          <span className="tabular-nums">₹ 5,340</span>
        </div>
      </div>
    </Shell>
  );
}

function Investigations() {
  const visits = ["12 Sep", "03 Jun", "18 Jan"];
  return (
    <Shell title="Investigations and history" tab="Patient Library">
      <div className="grid h-full grid-cols-[1fr_1.2fr] gap-2">
        <div className="relative overflow-hidden rounded-md bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/fundus-480.webp" alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
          <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1 text-white">Fundus, RE</span>
        </div>
        <div className="flex flex-col gap-1.5">
          {visits.map((v, i) => (
            <div key={v} className="rounded-md border bg-white p-1.5" style={{ borderColor: i === 0 ? bronze : line }}>
              <div className="flex justify-between font-medium">
                <span>{v}</span>
                <span style={{ color: muted }}>{["OCT, fundus", "Visual field", "Biometry"][i]}</span>
              </div>
              <div style={{ color: muted }}>{["Macula normal, CMT 248 µm", "No progression", "AL 23.4 mm, K 43.8 D"][i]}</div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

function Analytics() {
  const bars = [42, 55, 48, 61, 58, 70, 66, 74, 69, 80, 77, 85];
  return (
    <Shell title="Practice overview, this month" tab="Analytics">
      <div className="mb-2 grid grid-cols-3 gap-1.5">
        {[
          ["OPD visits", "1,284"],
          ["Surgeries", "96"],
          ["Collections", "₹ 18.4 L"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-md border bg-white p-1.5" style={{ borderColor: line }}>
            <div style={{ color: muted }}>{k}</div>
            <div className="font-semibold tabular-nums" style={{ fontSize: 14 }}>{v}</div>
          </div>
        ))}
      </div>
      <div className="flex h-[55%] items-end gap-1 rounded-md border bg-white p-2" style={{ borderColor: line }}>
        {bars.map((b, i) => (
          <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${b}%`, background: i === bars.length - 1 ? bronze : "#9dc4be" }} />
        ))}
      </div>
    </Shell>
  );
}

const map: Record<ScreenKind, () => React.ReactNode> = {
  registration: Registration,
  queue: Queue,
  emr: Emr,
  billing: Billing,
  investigations: Investigations,
  analytics: Analytics,
};

export const screenLabels: Record<ScreenKind, string> = {
  registration: "PPMS new encounter screen with ophthalmic chief complaints, sample data",
  queue: "PPMS OPD queue with today's appointment counts, sample data",
  emr: "PPMS ophthalmic examination record with sample data",
  billing: "PPMS visit bill flowing to pharmacy and optical, with sample data",
  investigations: "PPMS investigations and visit history with sample data",
  analytics: "PPMS practice overview chart with sample data",
};

export function AppScreen({ kind, className = "", style }: { kind: ScreenKind; className?: string; style?: CSSProperties }) {
  const C = map[kind];
  return (
    <div role="img" aria-label={screenLabels[kind]} className={`aspect-[16/10] overflow-hidden rounded-lg ${className}`} style={style}>
      <div aria-hidden="true" className="h-full w-full">
        <C />
      </div>
    </div>
  );
}
