import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Theme = "dark" | "light";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("theme")) as Theme | null;
    const initial: Theme = stored ?? "dark";
    setTheme(initial);
    document.documentElement.classList.toggle("light", initial === "light");
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("light", next === "light");
    try { localStorage.setItem("theme", next); } catch {}
  };

  const isLight = theme === "light";

  return (
    <button
      onClick={toggle}
      data-magnet
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      title={`Switch to ${isLight ? "dark" : "light"} mode`}
      className="glass relative ml-1 inline-flex h-8 w-14 items-center rounded-full p-1 transition hover:border-cyan/40"
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-[12px] ${
          isLight ? "ml-auto from-yellow-300 to-orange-400 text-background" : "from-cyan to-purple text-background"
        }`}
        style={{ boxShadow: "0 0 12px var(--cyan)" }}
      >
        {isLight ? "☀" : "☾"}
      </motion.span>
    </button>
  );
}