/**
 * Schematic floor plan: the oval atrium ringed by 24 units, with this outlet's unit lit.
 * Positions are illustrative (derived from the unit number), good enough to orient a visitor.
 */
export default function FloorMap({ floor, unit, name }: { floor: string; unit: string; name: string }) {
  const num = parseInt(unit.replace(/\D/g, "") || "0", 10);
  const target = unit.toLowerCase().includes("terrace") ? 6 : num % 24;
  const cx = 200, cy = 130, R1 = 150, R2 = 112, r1 = 100, r2 = 74;
  const seg = (k: number) => {
    const a0 = (k / 24) * Math.PI * 2 - Math.PI / 2 + 0.02;
    const a1 = ((k + 1) / 24) * Math.PI * 2 - Math.PI / 2 - 0.02;
    const p = (a: number, rx: number, ry: number) => `${(cx + Math.cos(a) * rx).toFixed(1)} ${(cy + Math.sin(a) * ry).toFixed(1)}`;
    return `M${p(a0, R1, r1)} A${R1} ${r1} 0 0 1 ${p(a1, R1, r1)} L${p(a1, R2, r2)} A${R2} ${r2} 0 0 0 ${p(a0, R2, r2)}Z`;
  };
  const am = ((target + 0.5) / 24) * Math.PI * 2 - Math.PI / 2;
  const pin = { x: cx + Math.cos(am) * (R1 + R2) / 2, y: cy + Math.sin(am) * (r1 + r2) / 2 };

  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox="0 0 400 270" role="img" aria-label={`Floor plan of ${floor === "G" ? "the ground floor" : `level ${floor.slice(1)}`}, showing ${name} at unit ${unit}`} style={{ width: "100%", height: "auto" }}>
        <rect x="1" y="1" width="398" height="268" fill="none" stroke="var(--rule)" />
        {Array.from({ length: 24 }, (_, k) => (
          <path key={k} d={seg(k)} fill={k === target ? "var(--ink)" : "var(--stone)"} stroke="var(--porcelain)" strokeWidth="1.5" />
        ))}
        <ellipse cx={cx} cy={cy} rx={r2 + 26} ry={r2 - 2} fill="none" stroke="var(--rule)" strokeDasharray="3 4" />
        <ellipse cx={cx} cy={cy} rx="30" ry="20" fill="none" stroke="var(--bronze)" strokeOpacity=".6" />
        <text x={cx} y={cy + 4} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill="var(--text-2)">Atrium</text>
        <circle cx={pin.x} cy={pin.y} r="11" fill="var(--amber)" fillOpacity=".25" />
        <circle cx={pin.x} cy={pin.y} r="4.5" fill="var(--amber)" />
        <text x="14" y="258" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-2)">{floor === "G" ? "GROUND" : `LEVEL ${floor.slice(1)}`} · {unit}</text>
        <text x="386" y="258" textAnchor="end" fontSize="10" fontFamily="var(--font-mono)" fill="var(--text-3)">N</text>
      </svg>
    </figure>
  );
}
