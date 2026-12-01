"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { outlets, outletHref } from "@/content/outlets";
import { floors, type Floor } from "@/content/site";
import s from "./MallMap.module.css";

const ORDER: Floor[] = ["L5", "L4", "L3", "L2", "L1", "G"];
const slotOf = (unit: string) => (unit.toLowerCase().includes("terrace") ? 6 : parseInt(unit.replace(/\D/g, "") || "0", 10) % 24);

/** Interactive schematic: pick a floor, see every outlet on it, hover a name to light its unit. */
export default function MallMap() {
  const params = useSearchParams();
  const want = params.get("unit");
  const start = outlets.find((o) => o.unit === want);
  const [floor, setFloor] = useState<Floor>(start?.floor ?? "G");
  const [lit, setLit] = useState<string | null>(want);
  useEffect(() => { if (start) { setFloor(start.floor); setLit(start.unit); } }, [start]);

  const here = useMemo(() => outlets.filter((o) => o.floor === floor).sort((a, b) => a.unit.localeCompare(b.unit)), [floor]);
  const info = floors.find((f) => f.code === floor)!;

  const cx = 300, cy = 200, R1 = 240, R2 = 182, r1 = 160, r2 = 118;
  const seg = (k: number) => {
    const a0 = (k / 24) * Math.PI * 2 - Math.PI / 2 + 0.015;
    const a1 = ((k + 1) / 24) * Math.PI * 2 - Math.PI / 2 - 0.015;
    const p = (a: number, rx: number, ry: number) => `${(cx + Math.cos(a) * rx).toFixed(1)} ${(cy + Math.sin(a) * ry).toFixed(1)}`;
    return `M${p(a0, R1, r1)} A${R1} ${r1} 0 0 1 ${p(a1, R1, r1)} L${p(a1, R2, r2)} A${R2} ${r2} 0 0 0 ${p(a0, R2, r2)}Z`;
  };
  const taken = new Map(here.map((o) => [slotOf(o.unit), o]));

  return (
    <div className={s.map}>
      <div className={s.tabs} role="tablist" aria-label="Floor">
        {ORDER.map((f) => (
          <button key={f} type="button" role="tab" aria-selected={f === floor} onClick={() => { setFloor(f); setLit(null); }}>
            <span className={s.code}>{f}</span>
            <span className={s.tabName}>{floors.find((x) => x.code === f)!.name}</span>
          </button>
        ))}
      </div>

      <div className={s.body}>
        <svg viewBox="0 0 600 400" className={s.svg} role="img" aria-label={`Plan of ${info.name}, ${here.length} outlets`}>
          {Array.from({ length: 24 }, (_, k) => {
            const o = taken.get(k);
            const on = o && lit === o.unit;
            return (
              <path
                key={k}
                d={seg(k)}
                className={s.unit}
                data-taken={!!o}
                data-on={!!on}
                onMouseEnter={() => o && setLit(o.unit)}
              />
            );
          })}
          <ellipse cx={cx} cy={cy} rx={R2 - 30} ry={r2 - 22} fill="none" stroke="var(--rule)" strokeDasharray="3 5" />
          <ellipse cx={cx} cy={cy} rx="54" ry="36" fill="none" stroke="var(--bronze)" strokeOpacity=".55" />
          <text x={cx} y={cy + 4} textAnchor="middle" className={s.atrium}>Fountain atrium</text>
          <text x="20" y="388" className={s.legend}>{floor === "G" ? "GROUND FLOOR" : `LEVEL ${floor.slice(1)}`} · {info.name.toUpperCase()}</text>
        </svg>

        <div className={s.side}>
          <p className={s.line}>{info.line}</p>
          {here.length ? (
            <ul className={s.list}>
              {here.map((o) => (
                <li key={o.slug} data-on={lit === o.unit} onMouseEnter={() => setLit(o.unit)}>
                  <Link href={outletHref(o)} onFocus={() => setLit(o.unit)}>
                    <span className={s.name}>{o.name}</span>
                    <span className={s.unitNo}>{o.unit}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={s.line}>The hotel lobby, the Sky Terrace and its restaurants are on this level.</p>
          )}
        </div>
      </div>
    </div>
  );
}
