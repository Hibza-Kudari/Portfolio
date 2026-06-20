import { useEffect, useState } from "react";

export function Spotlight() {
  const [p, setP] = useState({ x: 50, y: 30 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setP({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 transition-[background] duration-200"
      style={{
        background: `radial-gradient(600px circle at ${p.x}% ${p.y}%, oklch(0.82 0.17 200 / 0.10), transparent 60%)`,
      }}
    />
  );
}