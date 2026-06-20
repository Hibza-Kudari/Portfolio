import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let rx = 0, ry = 0, x = 0, y = 0;
    const onMove = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      }
    };
    let scale = 1;
    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0) scale(${scale})`;
      }
      requestAnimationFrame(tick);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const h = !!t.closest("a,button,[data-magnet]");
      setHover(h);
      scale = h ? 1.4 : 1;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    tick();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dot}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full bg-cyan md:block"
        style={{ boxShadow: "0 0 12px var(--cyan), 0 0 24px var(--cyan)" }}
      />
      <div
        ref={ring}
        className={`pointer-events-none fixed left-0 top-0 z-[9998] hidden h-10 w-10 rounded-full border md:block ${
          hover ? "border-purple/80 opacity-100" : "border-cyan/50 opacity-70"
        }`}
        style={{ borderWidth: 1, transition: "border-color 200ms, opacity 200ms" }}
      />
    </>
  );
}