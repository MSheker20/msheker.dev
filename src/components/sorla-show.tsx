"use client";

import Image from "next/image";
import { useState } from "react";

export type ShowScreen = { name: string; note: string; mat: string; shots: { src: string; alt: string; width: number; height: number }[] };

/**
 * Sorla's screens behind named tabs: the list on one side, the picture on its coloured mat on the other.
 * Used in the project section (with `children` above the tabs) and on Sorla's own page (`stamp` look).
 */
export function SorlaShow({ screens, label, stamp = false, children }: { screens: ShowScreen[]; label: string; stamp?: boolean; children?: React.ReactNode }) {
  const [active, setActive] = useState(0);
  return (
    <div className={`show ${stamp ? "show-stamp" : ""}`}>
      <div className="show-side">
        {children}
        <div role="group" aria-label={label} className="show-tabs">
          {screens.map((s, i) => (
            <button key={s.name} type="button" className="show-tab" aria-pressed={i === active} onClick={() => setActive(i)}>
              <span>{s.name}</span>
              <small>{s.note}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="show-mat" style={{ backgroundColor: screens[active].mat }}>
        {screens.map((s, i) => (
          <div key={s.name} className="show-pic" data-on={i === active}>
            {s.shots.map((shot) => (
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                sizes={s.shots.length > 1 ? "240px" : "(min-width: 1440px) 880px, (min-width: 980px) 65vw, 92vw"}
                className={s.shots.length > 1 ? "show-phone" : "show-screen"}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
