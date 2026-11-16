"use client";

import { useEffect, useRef, useState } from "react";
import { AppScreen, type ScreenKind } from "./AppScreen";

/** Renders an AppScreen at a fixed design size (640×395) and scales it to fit its box. */
export function ScaledScreen({ kind }: { kind: ScreenKind }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="h-full w-full overflow-hidden">
      <div style={{ width: 640, height: 395, transformOrigin: "0 0", transform: `scale(${scale})` }}>
        <AppScreen kind={kind} className="!aspect-auto h-full w-full !rounded-none" />
      </div>
    </div>
  );
}
