import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ParticleField } from "@/components/portfolio/ParticleField";
import { Spotlight } from "@/components/portfolio/Spotlight";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { TiltCard } from "@/components/portfolio/TiltCard";
import { ThemeToggle } from "@/components/portfolio/ThemeToggle";

import { TechOrbit } from "@/components/portfolio/TechOrbit";
import { ProjectShowcase } from "@/components/portfolio/ProjectShowcase";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hibza Kudari — AI Engineer & Innovator" },
      {
        name: "description",
        content:
          "Portfolio of Hibza Kudari — AI & ML undergraduate building intelligent systems, LLM-powered apps and the future with AI.",
      },
      { property: "og:title", content: "Hibza Kudari — AI Engineer & Innovator" },
      {
        property: "og:description",
        content: "Building intelligent systems, innovative products, and the future with AI.",
      },
    ],
  }),
  component: Index,
});

/* ----------------------------- Data ----------------------------- */

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Timeline" },
  { id: "contact", label: "Contact" },
];

const SKILL_CATEGORIES = [
  {
    name: "Artificial Intelligence",
    icon: "◉",
    skills: [
      { name: "LLMs / Ollama", level: 88 },
      { name: "LangChain", level: 90 },
      { name: "RAG Systems", level: 92 },
      { name: "Multi-Agent Systems", level: 80 },
    ],
  },
  {
    name: "Machine Learning",
    icon: "◈",
    skills: [
      { name: "Scikit-learn", level: 85 },
      { name: "Logistic Regression / SVM", level: 82 },
      { name: "Random Forest", level: 80 },
      { name: "Sentence Transformers", level: 84 },
    ],
  },
  {
    name: "Development",
    icon: "◇",
    skills: [
      { name: "Python", level: 92 },
      { name: "JavaScript / React.js", level: 80 },
      { name: "Flask / Node.js", level: 78 },
      { name: "Java / C / C++", level: 75 },
    ],
  },
  {
    name: "Data & Tools",
    icon: "◆",
    skills: [
      { name: "FAISS / Vector DBs", level: 86 },
      { name: "Streamlit / Plotly", level: 88 },
      { name: "OpenCV / EasyOCR", level: 82 },
      { name: "SQL / MySQL", level: 78 },
    ],
  },
];

type Project = {
  title: string;
  category: "AI" | "Web" | "Systems";
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  highlight?: string;
};

const PROJECTS: Project[] = [
  {
    title: "LangChain RAG PDF Assistant",
    category: "AI",
    description:
      "End-to-end Retrieval-Augmented Generation chatbot for semantic PDF search, document-grounded Q&A and source-backed AI answers with conversational memory.",
    tags: ["LangChain", "FAISS", "Ollama", "Llama 3.2", "Streamlit"],
    github: "https://github.com/Hibza-Kudari/langchain-rag-pdf-assistant",
  },
  {
    title: "Multi-Agent AI Resume Analyzer",
    category: "AI",
    description:
      "Domain-agnostic multi-agent system performing ATS scoring, dynamic skill-gap analysis and interview question generation via LLM-driven job requirement extraction.",
    tags: ["LLM Agents", "EasyOCR", "Plotly", "Ollama", "Python"],
    github: "https://github.com/Hibza-Kudari/multi-agent-ai-resume-analyzer",
  },
  {
    title: "Diabetes Prediction System",
    category: "AI",
    description:
      "ML pipeline benchmarking Logistic Regression, Decision Tree, Random Forest and SVM, surfaced through an interactive Streamlit experience.",
    tags: ["Scikit-learn", "Streamlit", "Pandas"],
    github: "https://github.com/Hibza-Kudari/diabetes-prediction-system",
  },
  {
    title: "Digital Image Processing Simulator",
    category: "AI",
    description:
      "Interactive learning platform with live simulations and visual demos of DIP concepts. Awarded 1st place in the 6th-semester PBL competition.",
    tags: ["OpenCV", "Streamlit", "React", "Node.js"],
    highlight: "1st Place — PBL",
  },
  {
    title: "Aadhaar KYC System",
    category: "Web",
    description:
      "Full-stack KYC verification with OCR-based Aadhaar extraction and face recognition to match identity against the card photograph.",
    tags: ["React", "Node.js", "Tesseract OCR", "face-api.js"],
    github: "https://github.com/Hibza-Kudari/aadhaar-kyc-system",
  },
  {
    title: "ScanPayGo — Smart Bus Ticketing",
    category: "Systems",
    description:
      "Wallet-based bus ticket booking with QR/NFC validation, deposit-driven booking, refunds and admin control.",
    tags: ["Flask", "SQLite", "Bootstrap", "QR"],
    github: "https://github.com/Hibza-Kudari/ScanPayGo",
  },
  {
    title: "Karwar Tourism",
    category: "Web",
    description:
      "Tourism showcase site for Karwar with curated destinations, immersive imagery and modern responsive UI.",
    tags: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/Hibza-Kudari/karwar-tourism",
  },
  {
    title: "HTML Tag Balancer in C",
    category: "Systems",
    description:
      "Stack-based parser written in C that validates whether HTML tags are properly balanced. Ships with a Makefile and sample files.",
    tags: ["C", "Stacks", "Parsing"],
    github: "https://github.com/Hibza-Kudari/html-tags-using-c",
  },
];

const TIMELINE = [
  {
    year: "2023 — 2027",
    title: "B.E. in Artificial Intelligence & Machine Learning",
    org: "St Joseph Engineering College, Mangalore",
    detail: "CGPA 8.65 · Specialising in LLMs, RAG systems, computer vision and multi-agent AI.",
  },
  {
    year: "2026",
    title: "1st Place — PBL Competition",
    org: "6th Semester Project-Based Learning",
    detail: "Awarded for the Digital Image Processing Learning Simulator — interactive DIP education platform.",
  },
  {
    year: "2024 — Present",
    title: "Independent AI Research & Builds",
    org: "Self-directed",
    detail: "Shipping LLM-powered apps: RAG chatbots, multi-agent resume analyzers, OCR + ML pipelines.",
  },
  {
    year: "2021 — 2023",
    title: "Pre-University · PCMB",
    org: "St. Joseph PU College, Karwar",
    detail: "Scored 89% with a focus on math and computing fundamentals.",
  },
];

const STATS = [
  { value: "12+", label: "Projects shipped" },
  { value: "8.65", label: "CGPA" },
  { value: "1st", label: "PBL Award" },
  { value: "∞", label: "Curiosity" },
];

/* ----------------------------- Boot loader ----------------------------- */

function BootLoader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2200;
    const startedAt = performance.now();
    let frame = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const next = Math.min(100, Math.round(((now - startedAt) / duration) * 100));
      setProgress(next);

      if (next < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(onDone, 250);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.015 }}
      transition={{ duration: 0.65, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-background"
    >
      <div className="grid-bg absolute inset-0 opacity-30" />
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative flex w-[min(360px,82vw)] flex-col items-center"
      >
        <motion.div
          animate={{ textShadow: ["0 0 18px var(--cyan)", "0 0 34px var(--purple)", "0 0 18px var(--cyan)"] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-gradient text-7xl font-black tracking-tight sm:text-8xl"
        >
          HK
        </motion.div>
        <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan to-purple shadow-[0_0_22px_var(--cyan)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 flex w-full items-center justify-between font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
          <span>Loading</span>
          <span>{progress}%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ----------------------------- Nav ----------------------------- */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
      <nav className="glass-strong flex max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full px-2 py-2 text-sm">
        <a href="#top" className="shrink-0 px-3 py-1.5 font-semibold tracking-tight sm:px-4">
          <span className="text-gradient">HK</span>
          <span className="ml-1 hidden text-muted-foreground lg:inline">/</span>
          <span className="ml-1 hidden text-muted-foreground lg:inline">hibza</span>
        </a>
        <div className="hidden items-center gap-0.5 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rounded-full px-3 py-1.5 text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          data-magnet
          className="ml-1 hidden shrink-0 rounded-full bg-gradient-to-r from-cyan to-purple px-4 py-1.5 text-xs font-semibold text-background transition hover:opacity-90 sm:inline-flex"
        >
          Let's talk
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}

/* ----------------------------- Hero ----------------------------- */

const SUB_PHRASES = ["AI Enthusiast", "Developer", "Innovator", "Problem Solver"];

function TypingRotator() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = SUB_PHRASES[i % SUB_PHRASES.length];
    const speed = deleting ? 45 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDeleting(true), 1200);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((v) => v + 1);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return (
    <span className="text-cyan">
      {text}
      <span className="cursor-blink">|</span>
    </span>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div
        className="hero-blob absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--cyan), transparent 60%)" }}
      />
      <div
        className="hero-blob absolute -right-40 bottom-10 -z-10 h-[480px] w-[480px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--purple), transparent 60%)" }}
      />
      <div
        className="hero-blob absolute right-1/3 top-1/2 -z-10 h-[300px] w-[300px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.7 0.2 330), transparent 60%)" }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, white 0px, white 1px, transparent 1px, transparent 3px)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:gap-20 lg:px-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Hi, I'm Hibza{" "}
            <span className="text-gradient glitch-name" data-text="Kudari">
              Kudari
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            I design and ship LLM-powered apps, RAG pipelines and multi-agent systems. Currently exploring the frontier
            between humans, models and interfaces — one of four hats: <TypingRotator />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              data-magnet
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan to-purple px-6 py-3 text-sm font-semibold text-background transition hover:scale-[1.02]"
            >
              View Projects
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              data-magnet
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:border-cyan/40"
            >
              Contact Me
            </a>
          </motion.div>

          <div className="mt-12 grid max-w-lg grid-cols-2 gap-3 text-center sm:grid-cols-4 sm:gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-3 py-4">
                <div className="text-gradient text-2xl font-bold">{s.value}</div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div
            className="absolute inset-0 animate-pulse-glow rounded-full"
            style={{ background: "var(--gradient-glow)" }}
          />
          <TechOrbit />
          {/* floating chips */}
          <FloatingChip className="left-2 top-10" delay={0}>
            LLM
          </FloatingChip>
          <FloatingChip className="right-4 top-24" delay={0.6}>
            RAG
          </FloatingChip>
          <FloatingChip className="left-0 bottom-16" delay={1.2}>
            Agents
          </FloatingChip>
          <FloatingChip className="right-2 bottom-6" delay={1.8}>
            Vision
          </FloatingChip>
        </div>
      </div>
    </section>
  );
}

function FloatingChip({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + delay, duration: 0.6 }}
      className={`glass animate-float absolute rounded-full px-3 py-1 font-mono text-xs text-cyan ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="mr-1 text-purple">◉</span>
      {children}
    </motion.div>
  );
}

/* ----------------------------- Section helpers ----------------------------- */

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center"
    >
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-cyan">
        <span className="h-px w-8 bg-cyan/60" /> {kicker} <span className="h-px w-8 bg-cyan/60" />
      </div>
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {sub && <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">{sub}</p>}
    </motion.div>
  );
}

/* ----------------------------- About ----------------------------- */

function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 sm:px-8 lg:px-12 lg:py-36">
      <SectionTitle kicker="// profile" title="About Me" sub="A futuristic snapshot of who's behind the terminal." />
      <div className="grid gap-6 lg:grid-cols-3">
        <TiltCard className="glass-strong rounded-3xl p-8 lg:col-span-2">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-cyan">
            <span className="h-2 w-2 rounded-full bg-cyan glow-cyan" />
            identity.json
          </div>
          <h3 className="mt-4 text-2xl font-semibold">AI & ML undergraduate · Builder · Researcher</h3>
          <p className="mt-4 text-muted-foreground">
            I'm an Artificial Intelligence and Machine Learning student at St Joseph Engineering College, Mangalore. My
            playground is the intersection of LLMs, retrieval systems and human-centred interfaces — I love turning
            messy real-world problems into clean, intelligent products.
          </p>
          <p className="mt-3 text-muted-foreground">
            From RAG chatbots and multi-agent resume analyzers to OCR-driven KYC and full-stack ticketing systems, I
            ship across the stack — and I care deeply about how the experience feels, not just how it works.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
            {[
              ["location", "Mangalore, IN"],
              ["degree", "B.E. AI & ML"],
              ["focus", "LLMs · RAG"],
              ["status", "Open to roles"],
            ].map(([k, v]) => (
              <div key={k} className="glass rounded-xl p-3">
                <div className="text-muted-foreground">{k}</div>
                <div className="mt-1 text-foreground">{v}</div>
              </div>
            ))}
          </div>
        </TiltCard>

        <TiltCard className="glass-strong rounded-3xl p-8">
          <div className="font-mono text-xs uppercase tracking-widest text-purple">// signal</div>
          <h3 className="mt-4 text-xl font-semibold">What I'm exploring now</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {[
              "Multi-agent orchestration with local LLMs",
              "Production-grade RAG with FAISS + reranking",
              "OCR pipelines for noisy, scanned documents",
              "Designing AI UX that feels alive, not robotic",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan glow-cyan" />
                {t}
              </li>
            ))}
          </ul>
        </TiltCard>
      </div>
    </section>
  );
}

/* ----------------------------- Skills ----------------------------- */

function RadialSkill({ name, level }: { name: string; level: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-16 w-16 flex-shrink-0">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 70 70">
          <circle cx="35" cy="35" r={r} stroke="oklch(1 0 0 / 0.08)" strokeWidth="6" fill="none" />
          <motion.circle
            cx="35"
            cy="35"
            r={r}
            stroke="url(#sk)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${c}` }}
            whileInView={{ strokeDasharray: `${(level / 100) * c} ${c}` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="sk" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.17 200)" />
              <stop offset="100%" stopColor="oklch(0.68 0.22 305)" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-cyan">{level}</div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{name}</div>
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-cyan to-purple"
          />
        </div>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-28 sm:px-8 lg:px-12 lg:py-36">
      <SectionTitle
        kicker="// capabilities"
        title="Skill Matrix"
        sub="Calibrated across AI research, engineering and product craft."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((cat) => (
          <TiltCard key={cat.name} className="glass-strong rounded-3xl p-6">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl text-cyan">{cat.icon}</span>
                <h3 className="text-lg font-semibold">{cat.name}</h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                module {String(SKILL_CATEGORIES.indexOf(cat) + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="space-y-4">
              {cat.skills.map((s) => (
                <RadialSkill key={s.name} {...s} />
              ))}
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Projects ----------------------------- */

function Projects() {
  return (
    <section id="projects" className="relative">
      <div className="mx-auto max-w-6xl px-6 pt-28 sm:px-8 lg:px-12 lg:pt-36">
        <SectionTitle
          kicker="// deployments"
          title="Selected Projects"
          sub="A snapshot of what I've shipped — scroll through to explore each build."
        />
      </div>
      <ProjectShowcase />
    </section>
  );
}

/* ----------------------------- Timeline ----------------------------- */

function Timeline() {
  return (
    <section id="experience" className="relative mx-auto max-w-5xl px-6 py-28 sm:px-8 lg:py-36">
      <SectionTitle
        kicker="// trajectory"
        title="Experience Timeline"
        sub="A holographic record of the milestones so far."
      />
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-cyan/0 via-cyan/60 to-purple/0 md:left-1/2" />
        <div className="space-y-12">
          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative grid grid-cols-[40px_1fr] gap-4 md:grid-cols-2 md:gap-12 ${
                i % 2 === 0 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="md:hidden" />
              <div className={i % 2 === 0 ? "md:text-left" : "md:text-right"}>
                <TiltCard className="glass-strong rounded-2xl p-6">
                  <div className="font-mono text-xs uppercase tracking-widest text-cyan">{t.year}</div>
                  <h3 className="mt-2 text-lg font-semibold">{t.title}</h3>
                  <div className="text-sm text-purple">{t.org}</div>
                  <p className="mt-3 text-sm text-muted-foreground">{t.detail}</p>
                </TiltCard>
              </div>
              {/* node */}
              <div className="absolute left-4 top-6 -translate-x-1/2 md:left-1/2">
                <span className="relative flex h-4 w-4">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
                  <span className="relative inline-flex h-4 w-4 rounded-full bg-gradient-to-br from-cyan to-purple glow-cyan" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Contact ----------------------------- */

function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28 sm:px-8 lg:py-36">
      <SectionTitle
        kicker="// connect"
        title="Let's Connect"
        sub="Reach out on any of these channels — I usually reply within a day."
      />

      <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {[
          { label: "Email", value: "hibzakudari171@gmail.com", href: "mailto:hibzakudari171@gmail.com", icon: "✉" },
          { label: "GitHub", value: "@Hibza-Kudari", href: "https://github.com/Hibza-Kudari", icon: "◇" },
          {
            label: "LinkedIn",
            value: "hibza-kudari",
            href: "https://www.linkedin.com/in/hibza-kudari-941737326/",
            icon: "◈",
          },
          { label: "Location", value: "Mangalore, India", href: "#", icon: "◉" },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") || s.href.startsWith("mailto") ? "_blank" : undefined}
            rel="noreferrer"
            data-magnet
            className="glass group flex items-center justify-between rounded-2xl p-5 transition hover:border-cyan/40"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/20 to-purple/20 text-cyan">
                {s.icon}
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                <div className="text-sm font-medium">{s.value}</div>
              </div>
            </div>
            <span className="text-muted-foreground transition group-hover:translate-x-1 group-hover:text-cyan">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <div className="font-mono">© {new Date().getFullYear()} Hibza Kudari · all systems nominal</div>
        <div className="font-mono">crafted with intent · mangalore, in</div>
      </div>
    </footer>
  );
}

/* ----------------------------- Page ----------------------------- */

function Index() {
  const [booting, setBooting] = useState(true);

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <AnimatePresence>{booting && <BootLoader onDone={() => setBooting(false)} />}</AnimatePresence>

      <ParticleField />
      <Spotlight />
      <CustomCursor />

      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
      <Footer />
    </main>
  );
}
