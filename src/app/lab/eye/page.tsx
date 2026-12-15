import type { Metadata } from "next";
import { Journey } from "@/components/eye/Journey";
import { JourneyCopy } from "@/components/sections/JourneyCopy";

export const metadata: Metadata = {
  title: "Eye lab",
  robots: { index: false, follow: false },
};

/** Isolated test bench for the eye journey. */
export default function EyeLab() {
  return (
    <main>
      <Journey>
        <JourneyCopy lab />
      </Journey>
      <div className="grid h-[60svh] place-items-center bg-[var(--bg)] text-[var(--text-muted)]">End of eye journey</div>
    </main>
  );
}
