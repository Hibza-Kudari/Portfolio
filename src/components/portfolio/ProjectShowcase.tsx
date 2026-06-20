import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

/**
 * ProjectShowcase — a pinned full-screen scroll sequence. One tall track
 * holds N project "scenes"; a sticky stage fills the viewport and scroll
 * position drives which scene is active plus its zoom/crossfade, the same
 * way the planet-zoom reference handles Earth → Venus → Mars.
 */

type ShowcaseProject = {
  index: string;
  title: string;
  status: "LIVE" | "BUILDING" | "ARCHIVED";
  stack: string[];
  description: string;
  visual: "rag" | "agents" | "ocr" | "embed" | "systems";
  github?: string;
};

const SHOWCASE: ShowcaseProject[] = [
  {
    index: "01",
    title: "LangChain RAG PDF Assistant",
    status: "LIVE",
    stack: ["LangChain", "FAISS", "Llama 3.2", "Streamlit"],
    description:
      " LangChain-powered Retrieval-Augmented Generation (RAG) chatbot that enables semantic PDF search, document-grounded question answering, AI-generated summaries, and source-backed responses using FAISS vector retrieval and MiniLM embeddings.",
    visual: "rag",
    github: "https://github.com/Hibza-Kudari/langchain-rag-pdf-assistant",
  },
  {
    index: "02",
    title: "Multi-Agent AI Resume Analyzer",
    status: "LIVE",
    stack: ["LLM Agents", "EasyOCR", "Plotly", "Ollama"],
    description:
      "ATS scoring, skill-gap analysis and interview question generation via LLM-driven job requirement extraction.",
    visual: "agents",
    github: "https://github.com/Hibza-Kudari/multi-agent-ai-resume-analyzer",
  },
  {
    index: "03",
    title: "Aadhaar KYC System",
    status: "LIVE",
    stack: ["Tesseract OCR", "face-api.js", "React", "Node.js"],
    description:
      "Full-stack KYC verification with OCR-based Aadhaar extraction and face recognition matched against the card photo.",
    visual: "ocr",
    github: "https://github.com/Hibza-Kudari/aadhaar-kyc-system",
  },
  {
    index: "04",
    title: "Digital Image Processing Simulator",
    status: "ARCHIVED",
    stack: ["OpenCV", "Streamlit", "React", "NumPy"],
    description:
      "Interactive learning platform with live simulations of DIP concepts — 1st place, 6th-semester PBL competition.",
    visual: "embed",
    github: "https://github.com/Hibza-Kudari",
  },
  {
    index: "05",
    title: "ScanPayGo — Smart Bus Ticketing",
    status: "LIVE",
    stack: ["Flask", "SQLite", "QR Code", "Bootstrap"],
    description: "Wallet-based booking with QR/NFC validation, deposit-driven booking, refunds and admin control.",
    visual: "systems",
    github: "https://github.com/Hibza-Kudari/ScanPayGo",
  },
];

const N = SHOWCASE.length;

export function ProjectShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  return (
    // Track height: one full viewport per project, so each gets an equal
    // scroll segment. The sticky stage below stays pinned while this scrolls.
    <div ref={trackRef} className="relative" style={{ height: `${N * 100}svh` }}>
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* index rail — shows which project is active as you scroll */}
        <IndexRail progress={scrollYProgress} />

        {SHOWCASE.map((p, i) => (
          <Scene key={p.index} project={p} index={i} progress={scrollYProgress} />
        ))}

        {/* scroll hint, fades out after the first scene */}
        <ScrollHint progress={scrollYProgress} />
      </div>
    </div>
  );
}

/* ----------------------------- Index rail ----------------------------- */

function IndexRail({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="pointer-events-none absolute right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 sm:right-8 sm:flex lg:right-12">
      {SHOWCASE.map((p, i) => (
        <RailDot key={p.index} index={i} progress={progress} />
      ))}
    </div>
  );
}

function RailDot({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const segment = 1 / N;
  const center = index * segment + segment / 2;
  const EPS = 0.0001;
  // Clamp into [0,1] and nudge apart so the array stays strictly increasing
  // even at the very first/last rail dot, where the window would otherwise
  // spill outside the valid scroll-progress range.
  const ordered = (vals: number[]) => {
    const out: number[] = [];
    for (const v of vals) {
      const c = Math.min(1, Math.max(0, v));
      out.push(out.length && c <= out[out.length - 1] ? out[out.length - 1] + EPS : c);
    }
    return out;
  };
  const [o1, o2, o3, o4] = ordered([
    center - segment * 0.6,
    center - segment * 0.2,
    center + segment * 0.2,
    center + segment * 0.6,
  ]);
  const opacity = useTransform(progress, [o1, o2, o3, o4], [0.25, 1, 1, 0.25]);

  const [w1, w2, w3] = ordered([center - segment * 0.5, center, center + segment * 0.5]);
  const widthScale = useTransform(progress, [w1, w2, w3], [1, 2.4, 1]);
  return (
    <div className="flex items-center justify-end gap-2">
      <span className="font-mono text-[9px] text-muted-foreground">{SHOWCASE[index].index}</span>
      <motion.div
        style={{ opacity, scaleX: widthScale }}
        className="block h-1 w-4 origin-right rounded-full bg-gradient-to-r from-cyan to-purple"
      />
    </div>
  );
}

function ScrollHint({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0, 1 / N - 0.05, 1 / N], [1, 1, 0]);
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-center"
    >
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">scroll</div>
      <div className="mx-auto mt-2 h-8 w-5 rounded-full border border-white/20">
        <motion.div
          className="mx-auto mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

/* ----------------------------- Scene ----------------------------- */

function Scene({
  project,
  index,
  progress,
}: {
  project: ShowcaseProject;
  index: number;
  progress: MotionValue<number>;
}) {
  const segment = 1 / N;
  const start = index * segment;
  const end = start + segment;

  // Visual: quick zoom-in to settle, holds sharp for most of the segment,
  // then zooms further out as the next scene crossfades over it.
  const visualScale = useTransform(
    progress,
    [start, start + segment * 0.2, end - segment * 0.15, end],
    [1.25, 1, 1, 1.5]
  );
  const visualOpacity = useTransform(
    progress,
    [start, start + segment * 0.12, end - segment * 0.18, end],
    [0, 1, 1, 0]
  );

  // Copy: fades/rises in quickly, stays fully readable for the bulk of the
  // segment, exits only right at the very end as the next scene takes over.
  const copyOpacity = useTransform(
    progress,
    [start + segment * 0.08, start + segment * 0.22, end - segment * 0.22, end - segment * 0.05],
    [0, 1, 1, 0]
  );
  const copyY = useTransform(
    progress,
    [start + segment * 0.08, start + segment * 0.22, end - segment * 0.05],
    [24, 0, -16]
  );

  return (
    <div className="absolute inset-0">
      {/* Full-bleed visual */}
      <motion.div style={{ scale: visualScale, opacity: visualOpacity }} className="absolute inset-0">
        <FullScene visual={project.visual} />
      </motion.div>

      <div className="grid-bg absolute inset-0 opacity-10" />

      {/* Copy */}
      <motion.div
        style={{ opacity: copyOpacity, y: copyY }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Solid panel behind the text block — guarantees contrast no matter what's in the scene */}
        <div className="absolute left-1/2 top-1/2 h-[78%] w-[92%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-[2rem] bg-background/85 shadow-2xl backdrop-blur-md sm:h-[68%]" />

        <div className="relative mb-4 flex items-center gap-3">
          <span className="font-mono text-4xl font-bold text-cyan/60 sm:text-5xl">{project.index}</span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
              project.status === "LIVE"
                ? "bg-green-500/15 text-green-400"
                : project.status === "BUILDING"
                ? "bg-amber-500/15 text-amber-400"
                : "bg-white/10 text-muted-foreground"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {project.status === "LIVE" ? "Live Project" : project.status === "BUILDING" ? "In Progress" : "Archived"}
          </span>
        </div>

        <h3 className="relative max-w-2xl text-3xl font-bold leading-tight text-foreground sm:text-5xl">
          {project.title}
        </h3>
        <p className="relative mt-5 max-w-xl text-base leading-relaxed text-foreground/90 sm:text-lg">
          {project.description}
        </p>

        <div className="relative mt-6 flex flex-wrap justify-center gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            data-magnet
            className="group relative mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-purple px-6 py-3 text-sm font-semibold text-background transition hover:scale-[1.03]"
          >
            View on GitHub
            <span className="transition group-hover:translate-x-1">→</span>
          </a>
        )}
      </motion.div>
    </div>
  );
}

/* ----------------------------- Full-bleed AI visuals ----------------------------- */

function FullScene({ visual }: { visual: ShowcaseProject["visual"] }) {
  switch (visual) {
    case "rag":
      return <RagScene />;
    case "agents":
      return <AgentScene />;
    case "ocr":
      return <OcrScene />;
    case "embed":
      return <EmbedScene />;
    case "systems":
      return <SystemsScene />;
    default:
      return null;
  }
}

function SceneBase({ children, glow }: { children: ReactNode; glow: string }) {
  return (
    <div className="absolute inset-0" style={{ background: "oklch(0.12 0.04 270)" }}>
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: `radial-gradient(circle at 50% 45%, ${glow}, transparent 45%)` }}
      />
      {children}
    </div>
  );
}

function RagScene() {
  const nodes: [number, number][] = [
    [15, 20], [85, 20], [50, 12], [10, 55], [90, 55], [50, 50], [25, 85], [75, 85], [50, 92],
  ];
  return (
    <SceneBase glow="oklch(0.82 0.17 200 / 0.25)">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        {nodes.map(([x1, y1], i) =>
          nodes.slice(i + 1).map(([x2, y2], j) => {
            const d = Math.hypot(x1 - x2, y1 - y2);
            if (d > 40) return null;
            return (
              <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="oklch(0.82 0.17 200 / 0.25)" strokeWidth="0.25" />
            );
          })
        )}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.4 : 0.9} fill={i % 2 === 0 ? "#00e5ff" : "#a855f7"} opacity="0.85">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2.5 + i * 0.25}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-[8%] flex flex-col items-center justify-center gap-2.5 opacity-80">
        {["query.pdf", "→ embed(chunk[56])", "→ FAISS.search(k=4)", "→ llama3.2.generate()"].map((line, i) => (
          <div
            key={line}
            className="rounded-lg border border-cyan/25 bg-cyan/5 px-4 py-1.5 font-mono text-[11px] text-cyan backdrop-blur-sm sm:text-sm"
            style={{ animation: `float-y ${3 + i * 0.4}s ease-in-out infinite` }}
          >
            {line}
          </div>
        ))}
      </div>
    </SceneBase>
  );
}

function AgentScene() {
  const spokes: [number, number][] = [[20, 22], [80, 22], [12, 65], [88, 65], [50, 88]];
  return (
    <SceneBase glow="oklch(0.68 0.22 305 / 0.25)">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="50" cy="48" r="5" fill="#00e5ff" />
        <circle cx="50" cy="48" r="9" fill="none" stroke="oklch(0.82 0.17 200 / 0.4)" strokeWidth="0.3" />
        {spokes.map(([x, y], i) => (
          <g key={i}>
            <line x1="50" y1="48" x2={x} y2={y} stroke="oklch(0.68 0.22 305 / 0.35)" strokeWidth="0.3" />
            <circle cx={x} cy={y} r="2.6" fill="#a855f7" opacity="0.85">
              <animate attributeName="r" values="2.2;3;2.2" dur={`${2 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 rounded-full bg-purple/10 px-4 py-1.5 font-mono text-[11px] text-purple backdrop-blur-sm sm:text-sm">
        agent.route(resume.pdf) → 5 sub-agents
      </div>
    </SceneBase>
  );
}

function OcrScene() {
  return (
    <SceneBase glow="oklch(0.68 0.22 305 / 0.2)">
      <div className="absolute inset-x-0 bottom-[8%] flex items-center justify-center gap-8 opacity-80">
        <div className="relative w-44 rounded-lg border border-purple/30 bg-purple/5 p-4 backdrop-blur-sm sm:w-56">
          <div className="space-y-2">
            {[100, 75, 88, 55, 70].map((w, i) => (
              <div key={i} className="h-2 rounded-full bg-white/15" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div
            className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyan to-transparent"
            style={{ animation: "scan-y 2.2s ease-in-out infinite" }}
          />
        </div>
        <div className="relative h-24 w-24 rounded-full border-2 border-dashed border-cyan/50 sm:h-28 sm:w-28">
          <div className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border border-green-400 bg-green-400/30" />
          <div className="absolute -bottom-1 -left-1 h-3.5 w-3.5 rounded-full border border-green-400 bg-green-400/30" />
          <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-green-500/15 px-2.5 py-0.5 font-mono text-[10px] text-green-400">
            MATCH 98.2%
          </div>
        </div>
      </div>
      <style>{`@keyframes scan-y { 0%,100% { top: 5%; } 50% { top: 92%; } }`}</style>
    </SceneBase>
  );
}

function EmbedScene() {
  const dots = Array.from({ length: 30 }, (_, i) => ({
    x: 10 + ((i * 37) % 80),
    y: 10 + ((i * 53) % 80),
    c: i % 3,
  }));
  return (
    <SceneBase glow="oklch(0.6 0.7 150 / 0.18)">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r="1.1" fill={d.c === 0 ? "#00e5ff" : d.c === 1 ? "#a855f7" : "#22d97a"} opacity="0.8" />
        ))}
        <circle cx="50" cy="50" r="32" fill="none" stroke="oklch(0.82 0.17 200 / 0.25)" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
        <circle cx="50" cy="50" r="20" fill="none" stroke="oklch(0.68 0.22 305 / 0.2)" strokeWidth="0.3" strokeDasharray="1.5 1.5" />
      </svg>
      <div className="absolute bottom-[16%] left-1/2 -translate-x-1/2 rounded-full bg-green-500/10 px-4 py-1.5 font-mono text-[11px] text-green-400 backdrop-blur-sm sm:text-sm">
        kernel.convolve(image, edge_filter)
      </div>
    </SceneBase>
  );
}

function SystemsScene() {
  return (
    <SceneBase glow="oklch(0.82 0.17 200 / 0.2)">
      <div className="absolute inset-x-0 bottom-[6%] flex items-center justify-center gap-8 opacity-80">
        <div className="w-52 rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-[11px] text-green-400 backdrop-blur-sm sm:w-64 sm:text-xs">
          <div className="opacity-60">$ flask run --wallet</div>
          <div className="mt-1.5 opacity-90">✓ seat locked</div>
          <div className="opacity-90">✓ qr validated</div>
          <div className="mt-1.5 text-cyan">→ booking #0042 confirmed</div>
        </div>
        <div className="grid grid-cols-5 grid-rows-5 gap-1">
          {Array.from({ length: 25 }, (_, i) => (
            <div
              key={i}
              className="h-3 w-3 sm:h-3.5 sm:w-3.5"
              style={{ background: (i * 7) % 11 > 5 ? "oklch(0.82 0.17 200 / 0.8)" : "transparent" }}
            />
          ))}
        </div>
      </div>
    </SceneBase>
  );
}
