import { useEffect, useRef } from "react";

/**
 * TechOrbit — replaces the AIOrb (3D wireframe sphere) with a rotating
 * tech-stack orbit diagram: a glowing core surrounded by concentric rings
 * of orbiting skill badges, each ring spinning at its own speed/direction.
 */

type OrbitItem = {
  label: string;
  color: "cyan" | "purple" | "green" | "pink";
  ring: 1 | 2 | 3;
};

const ITEMS: OrbitItem[] = [
  { label: "PY", color: "cyan", ring: 1 },
  { label: "RAG", color: "purple", ring: 1 },
  { label: "LC", color: "green", ring: 2 },
  { label: "LLM", color: "pink", ring: 2 },
  { label: "OCR", color: "purple", ring: 2 },
  { label: "CV", color: "cyan", ring: 2 },
  { label: "FAISS", color: "cyan", ring: 3 },
  { label: "SQL", color: "purple", ring: 3 },
  { label: "GIT", color: "green", ring: 3 },
  { label: "Flask", color: "pink", ring: 3 },
  { label: "React", color: "cyan", ring: 3 },
];

const COLOR_HEX: Record<OrbitItem["color"], string> = {
  cyan: "#00e5ff",
  purple: "#a855f7",
  green: "#22d97a",
  pink: "#ff3d7f",
};

const RADII = [80, 145, 210]; // px, scales with the wrapper via CSS clamp below
const SPEEDS = [9, 15, 22]; // seconds per revolution

export function TechOrbit() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const dots = Array.from(wrap.querySelectorAll<HTMLDivElement>("[data-orbit-dot]"));

    let raf: number;
    let start: number | null = null;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = (ts - start) / 1000;

      dots.forEach((dot) => {
        const ring = Number(dot.dataset.ring);
        const idx = Number(dot.dataset.idx);
        const total = Number(dot.dataset.total);
        const radius = Number(dot.dataset.radius);
        const dir = ring % 2 === 0 ? -1 : 1;
        const speed = SPEEDS[ring - 1];
        const baseAngle = (idx / total) * Math.PI * 2;
        const angle = baseAngle + dir * elapsed * ((Math.PI * 2) / speed);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        dot.style.transform = `translate(${x}px, ${y}px)`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const grouped: Record<number, OrbitItem[]> = { 1: [], 2: [], 3: [] };
  ITEMS.forEach((item) => grouped[item.ring].push(item));

  return (
    <div
      ref={wrapRef}
      className="!absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Concentric guide rings */}
      {RADII.map((r, i) => (
        <div
          key={r}
          className="absolute rounded-full border"
          style={{
            width: r * 2,
            height: r * 2,
            borderColor:
              i === 0
                ? "oklch(0.82 0.17 200 / 0.18)"
                : i === 1
                ? "oklch(0.68 0.22 305 / 0.14)"
                : "oklch(0.6 0.7 150 / 0.1)",
            animation: `spin ${SPEEDS[i] * 1.4}s linear infinite ${i % 2 === 1 ? "reverse" : ""}`,
          }}
        />
      ))}

      {/* Glowing core */}
      <div
        className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full text-center font-mono text-[10px] font-bold leading-tight text-background sm:h-24 sm:w-24 sm:text-xs"
        style={{
          background: "linear-gradient(135deg, #00e5ff, #a855f7)",
          boxShadow: "0 0 40px rgba(0,229,255,0.45), 0 0 90px rgba(168,85,247,0.25)",
        }}
      >
        AI
        <br />
        ML
      </div>

      {/* Orbiting dots */}
      {Object.entries(grouped).map(([ringStr, items]) =>
        items.map((item, idx) => {
          const ring = Number(ringStr);
          const radius = RADII[ring - 1];
          const hex = COLOR_HEX[item.color];
          // initial position (angle 0) — JS animation takes over via transform
          const baseAngle = (idx / items.length) * Math.PI * 2;
          const x0 = Math.cos(baseAngle) * radius;
          const y0 = Math.sin(baseAngle) * radius;
          return (
            <div
              key={item.label}
              data-orbit-dot
              data-ring={ring}
              data-idx={idx}
              data-total={items.length}
              data-radius={radius}
              className="absolute flex h-8 w-8 items-center justify-center rounded-full font-mono text-[9px] font-bold sm:h-9 sm:w-9 sm:text-[10px]"
              style={{
                transform: `translate(${x0}px, ${y0}px)`,
                background: `${hex}22`,
                border: `1px solid ${hex}`,
                color: hex,
                boxShadow: `0 0 10px ${hex}55`,
              }}
            >
              {item.label}
            </div>
          );
        })
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
