import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  Sparkles,
  Rocket,
  Mail,
  Shield,
  Cpu,
  Layers,
  TerminalSquare,
  Stars,
  Github,
  Linkedin,
  BookOpen,
  Award,
  MapPin,
  Database,
  BrainCircuit,
  CircleCheck,
  Trophy,
  FileText,
  Users,
  Building2,
  ExternalLink,
} from "lucide-react";

// =====================================================
// Preet OS — Glassy iOS-style React Frontend
// =====================================================

// Helpers
const rand = (min: number, max: number) => Math.random() * (max - min) + min;

// Global content config
const META = {
  title: "Preet Karia",
  // make sure this matches the name in your public/ folder
  resume: "/Preet_Karia_Official_Resume_Software.pdf",
  location: "Santa Cruz, CA",
};

const NAV = ["Home", "Projects", "Research", "Hackathons", "About", "Contact"];

const HERO = {
  role: "Preet Karia · AI/ML & Robotics Engineer",
  bio: "Robotics Engineering @ UCSC. I work on reflection-aware SLAM, design RTL AI accelerators, and build production-grade autonomous agents.",
  tags: ["Robotics", "AI Systems", "Hardware", "Hackathons"],
  stats: [
    { label: "Hackathon Wins", val: "3" },
    { label: "Projects Built", val: "13+" },
    { label: "Research Areas", val: "3" },
    { label: "Lab", val: "ASL" },
  ],
};

const FEATURED = [
  {
    title: "Sentinel — AI Agent Safety OS",
    desc: "Middleware protection layer for autonomous agents. Intercepts risky actions (payments, deletions) using Sentry telemetry and requires Telnyx voice authorization before execution.",
    tags: ["OpenAI", "Sentry", "Telnyx", "Python", "Security"],
    icon: <Shield className="h-5 w-5" />,
  },
  {
    title: "OrderFlow Core",
    desc: "High-performance order book simulator with microsecond-level accuracy. Implements market-making strategies with inventory and risk management.",
    tags: ["Python", "C++", "Quant", "Sim"],
    icon: <Database className="h-5 w-5" />,
  },
  {
    title: "TinyTrainium — RTL AI Accelerator",
    desc: "Custom hardware accelerator for neural network inference. Implements a systolic array architecture for efficient matrix multiplication.",
    tags: ["Verilog", "RTL", "FPGA", "Hardware"],
    icon: <Cpu className="h-5 w-5" />,
  },
  {
    title: "DiffyBot — Reflection-Aware SLAM",
    desc: "Novel SLAM approach using depth + IR sensor fusion from RealSense cameras to detect and compensate for reflective surfaces.",
    tags: ["ROS 2", "C++", "SLAM", "Research"],
    icon: <BrainCircuit className="h-5 w-5" />,
  },
];

type ArchiveProject = {
  id: string;
  name: string;
  subtitle: string;
  tech: string[];
  summary: string;
  details: string;
  tools: string[];
  github?: string;
};

const ARCHIVE: ArchiveProject[] = [
  {
    id: "sentinel",
    name: "Sentinel",
    subtitle: "Real-Time Voice Authentication Firewall",
    tech: ["PYTHON", "SENTRY", "TELNYX", "AI SAFETY"],
    summary:
      "Sentinel is a real-time safety supervisor that sits between autonomous agents and the live browser/UI.",
    details:
      "Instead of allowing agents to directly click buttons, submit forms, or issue refunds, Sentinel intercepts every UI action as a structured event. High-risk actions are scored using configurable policies and Sentry telemetry, then gated behind Telnyx-powered voice verification. This turns agents from 'powerful but unpredictable' into 'powerful and trustworthy.'",
    tools: [
      "Python FastAPI backend with modular risk policies",
      "Telnyx voice IVR for human-in-the-loop authorization",
      "Sentry event stream for monitoring and audit trails",
      "Headless browser / DOM interceptor for action gating",
    ],
    github: "https://github.com/Preet37/Sentinel",
  },
  {
    id: "orderflow",
    name: "OrderFlow Core",
    subtitle: "High-frequency market microstructure simulator",
    tech: ["PYTHON", "C++", "QUANT", "TRADING"],
    summary:
      "Limit order book simulator for experimenting with market microstructure and HFT-style strategies.",
    details:
      "OrderFlow Core models real-time order placement, cancellation, and execution across price levels. It supports pluggable strategies for market making and execution, tracking PnL, inventory, and risk. Useful both as a research sandbox and as an intuition-building tool for HFT microstructure.",
    tools: [
      "Python orchestration with C++ hot-paths for matching engine",
      "Configurable limit order book depth and tick size",
      "Strategy modules for market making & execution algorithms",
      "Rich metrics for slippage, inventory, and fill quality",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "tinytrainium",
    name: "TinyTrainium",
    subtitle: "Verilog AI Accelerator Chip",
    tech: ["VERILOG", "FPGA", "HARDWARE ARCHITECTURE"],
    summary:
      "RTL accelerator core that implements a small systolic array for neural network inference.",
    details:
      "TinyTrainium is a Verilog accelerator designed around a 2×2 (and scalable) systolic MAC array with on-chip scratchpad memory. It streams weights and activations through the array, demonstrating how to trade off area, bandwidth, and latency for tiny ML hardware.",
    tools: [
      "Parameterized Verilog modules for MAC tiles and interconnect",
      "Custom on-chip SRAM scratchpad with DMA-like interface",
      "Simulation testbenches for matrix multiply & conv layers",
      "FPGA synthesis & timing validation",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "diffybot",
    name: "DiffyBot",
    subtitle: "RealSense SLAM & Reflection-Aware Navigation",
    tech: ["ROS 2", "C++", "ROBOTICS", "SLAM"],
    summary:
      "SLAM research robot that stays reliable in glassy, reflective environments where normal depth sensors fail.",
    details:
      "DiffyBot fuses depth + IR from Intel RealSense with custom filtering to flag reflective regions and correct noisy depth estimates. The robot runs ROS 2 for navigation and mapping, with experiments in reflection-aware costmaps and trajectory planning.",
    tools: [
      "RealSense D435i sensor pipeline (depth + IR)",
      "ROS 2 navigation stack with custom plugins",
      "C++ node for reflection-aware map updates",
      "Onboard compute for real-time SLAM experiments",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "onboarly",
    name: "Onboarly",
    subtitle: "AI Employee Onboarding Engine",
    tech: ["NEXT.JS", "LLMs", "AGENTS", "CALHACKS"],
    summary:
      "Hackathon-winning onboarding assistant that turns messy company docs into guided employee journeys.",
    details:
      "Onboarly ingests wikis, HR docs, and handbooks, then uses LLM agents to generate role-aware onboarding flows. New hires get tasks, explanations, and links; managers see progress and friction points.",
    tools: [
      "Next.js frontend with dynamic onboarding flows",
      "LLM-powered content chunking & summarization",
      "Task graph generation for each role/team",
      "Integrations for tracking completion and feedback",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "autoops",
    name: "AutoOps",
    subtitle: "Self-Healing AWS Operations Agent",
    tech: ["AWS", "BEDROCK", "DEVOPS", "SERVERLESS"],
    summary:
      "Reliability-focused agent that watches AWS telemetry and proposes (or executes) remediation steps.",
    details:
      "AutoOps consumes CloudWatch metrics and logs, uses Bedrock-hosted LLMs to classify incidents, and executes runbooks via AWS Lambda. The focus is on safe, explainable remediations with human override.",
    tools: [
      "AWS Bedrock for reasoning over incidents",
      "Lambda functions for remediation workflows",
      "CloudWatch alarms + log subscriptions",
      "Configurable safety rules for action gating",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "flowpilot",
    name: "FlowPilot",
    subtitle: "Autonomous Time-Blocking & Scheduling Agent",
    tech: ["PYTHON", "AI", "PRODUCTIVITY"],
    summary:
      "Agent that auto-builds time blocks on your calendar based on tasks, deadlines, and focus windows.",
    details:
      "FlowPilot connects to calendars, tasks, and inbox, then plans work blocks with constraints (class, sleep, meetings). It re-balances when things slip, and optimizes for deep work over random fragments.",
    tools: [
      "Python backend with scheduling heuristics",
      "LLM-assisted priority + effort estimation",
      "Integrations for Google Calendar / tasks",
      "Constraint-based time-block generator",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "iris",
    name: "Iris",
    subtitle: "Multimodal On-Device Personal Assistant",
    tech: ["LOCAL LLM", "COMPUTER VISION", "EDGE AI"],
    summary:
      "Privacy-preserving assistant that runs queries over on-device data and camera input.",
    details:
      "Iris experiments with local models to answer questions about what the user sees or stores on-device. It blends lightweight vision models with local LLMs to avoid sending raw data to the cloud.",
    tools: [
      "On-device LLM and vision models",
      "Camera capture + preprocessing pipeline",
      "Embeddings over local files / notes",
      "Low-latency UI for quick queries",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "cleandata",
    name: "CleanData",
    subtitle: "AI Data Cleaning & Normalization Pipeline",
    tech: ["PYTHON", "DATA ENGINEERING", "HACKMIT"],
    summary:
      "LLM-powered pipeline that cleans, deduplicates, and normalizes messy CSVs into analytics-ready tables.",
    details:
      "CleanData takes arbitrary CSV dumps, infers schema, fixes types, normalizes entities, and suggests transformations. Built for HackMIT with a focus on human-in-the-loop review and caching.",
    tools: [
      "Python ETL pipeline with streaming I/O",
      "LLM prompts for schema inference & repair",
      "Column-level quality checks & reports",
      "Caching layer for repeated datasets",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "seed-drones",
    name: "Seed Drones",
    subtitle: "Autonomous Seed-Planting Drone System",
    tech: ["DRONE", "PATH PLANNING", "HARDWARE"],
    summary:
      "Concept system for large-scale, autonomous reforestation using seed-planting drones.",
    details:
      "Seed Drones plan coverage paths over terrain, dropping seeds at environmentally appropriate locations. Focused on path planning, coverage efficiency, and basic seeding mechanisms.",
    tools: [
      "Drone platform + basic seeding hardware",
      "Path planning algorithms for coverage",
      "Simulation of terrain + obstacles",
      "Mission planner UI for deployment",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "waste-sorter",
    name: "Waste Sorter",
    subtitle: "Vision-Based Recycling Sorting Robot",
    tech: ["COMPUTER VISION", "CNN", "ROBOTICS", "ARDUINO"],
    summary:
      "Prototype robot that classifies recyclables on a conveyor and routes them into the correct bin.",
    details:
      "Waste Sorter uses a lightweight CNN to classify objects as trash/recycle/compost and actuates a sorting mechanism. Built to explore real-time CV + actuation loops on constrained hardware.",
    tools: [
      "Camera capture + image preprocessing",
      "CNN model for waste classification",
      "Arduino-controlled actuators",
      "Mechanical design for bin routing",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "ai-meal-planner",
    name: "AI Meal Planner",
    subtitle: "Personalized Nutrition & Meal Plan Generator",
    tech: ["PYTHON", "LLMs", "NUTRITION API"],
    summary:
      "Agent that builds weekly meal plans aligned with macros, budget, and schedule constraints.",
    details:
      "The planner queries nutrition APIs, generates recipes, and balances macros across days. It can respect constraints like vegetarian, time-to-cook windows, and cost per meal.",
    tools: [
      "Python backend orchestrating API calls",
      "LLM prompts for recipe generation",
      "Macro + calorie balancing logic",
      "Export to shopping lists and schedules",
    ],
    github: "https://github.com/Preet37",
  },
  {
    id: "learnify",
    name: "Learnify",
    subtitle: "AI Learning Explainer & Tutor",
    tech: ["REACT", "EDTECH", "GENERATIVE AI"],
    summary:
      "Learning copilot that breaks hard topics into bite-sized explanations with spaced repetition.",
    details:
      "Learnify takes in course material, identifies key concepts, then generates explanations, quizzes, and spaced repetition schedules. Built during an ACM hackathon and tuned for real students.",
    tools: [
      "React frontend for study sessions",
      "LLM prompts for multi-step explanations",
      "Spaced repetition scheduling engine",
      "Question bank and quiz generator",
    ],
    github: "https://github.com/Preet37",
  },
];

const HACKS = {
  wins: [
    {
      event: "AGI Hackathon",
      project: "Sentinel — AI Agent Safety OS with Sentry & Telnyx",
      year: "2025",
    },
    {
      event: "CalHacks",
      project: "Onboarly — AI-powered employee onboarding platform",
      year: "2025",
    },
    {
      event: "ACM Hackathon",
      project: "Learnify — Smart study companion with spaced repetition",
      year: "2025",
    },
  ],
  participated: ["HackMIT", "AWS Bedrock Hackathon", "YC Agent Jam", "NexHacks"],
};

const RESEARCH = {
  lab: "UCSC Computational Robotics Lab (Autonomous Systems Lab)",
  topics: [
    {
      title: "Reflection-Aware SLAM",
      body: "Developing novel SLAM algorithms that use depth + IR sensor fusion from Intel RealSense cameras to detect and compensate for reflective surfaces. This approach significantly improves mapping accuracy in environments with glass, mirrors, and polished floors.",
    },
    {
      title: "Robot Calibration & Manipulation",
      body: "Working with Baxter and Sawyer collaborative robots on kinematic calibration and manipulation tasks. Implementing real-time control systems for precise object manipulation in unstructured environments.",
    },
  ],
  stack: "SLAM, RealSense D435i, ROS, C++, Python, Point Clouds, Sensor Fusion",
};

const ABOUT = {
  name: "Preet Karia",
  subtitle: "Robotics Engineering @ UC Santa Cruz",
  t1: "I'm a founder-engineer building at the intersection of robotics and artificial intelligence. Currently pursuing Robotics Engineering at UC Santa Cruz, where I research reflection-aware SLAM and robot manipulation.",
  t2: "My work spans from hardware (Verilog RTL accelerators, depth sensors) to production LLM agents. I've won hackathons at AGI, CalHacks, and ACM, shipping production-grade applications in 24–48 hours.",
  t3: "I believe the most interesting problems sit at the boundaries between disciplines — where hardware meets AI, and where research meets rapid prototyping.",
};

const CONTACT = {
  headline: "Let's build something ambitious.",
  text: "Always interested in challenging problems at the intersection of robotics and AI. Open to research collaborations, hackathons, and full-time opportunities.",
  links: [
    { label: "Email Me", icon: Mail, href: "mailto:preet.karia.37@gmail.com" },
    {
      label: "LinkedIn",
      icon: Linkedin,
      href: "https://www.linkedin.com/in/preetkaria/",
    },
    {
      label: "GitHub",
      icon: Github,
      href: "https://github.com/Preet37",
    },
    {
      label: "Devpost",
      icon: Trophy,
      href: "https://devpost.com/preetkaria37",
    },
  ],
  footer: "© 2025 Preet Karia. Built with React, Tailwind, and Motion.",
  system: "Actively building in robotics & AI.",
};

// tech marquee content
const TECH_STACK = [
  "Python",
  "C++",
  "FastAPI",
  "React",
  "TypeScript",
  "ROS 2",
  "RealSense",
  "SLAM",
  "Verilog",
  "FPGA",
  "AWS",
  "Bedrock",
  "LLMs",
  "Postgres",
  "Convex",
  "Telnyx",
  "Sentry",
];

// ====== Visual FX (background blobs, particles, cursor glow) ======

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const { clientX: x, clientY: y } = e;
      ref.current.style.setProperty("--mx", `${x}px`);
      ref.current.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-10"
      style={{
        background:
          "radial-gradient(700px 700px at var(--mx) var(--my), rgba(56,189,248,0.24), transparent 60%), radial-gradient(520px 520px at calc(var(--mx) - 180px) calc(var(--my) + 140px), rgba(244,114,182,0.24), transparent 60%)",
        mixBlendMode: "screen",
      }}
    />
  );
}

function BackgroundBlobs() {
  const blobs = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        size: rand(260, 460),
        x: rand(0, 100),
        y: rand(0, 100),
        h: rand(180, 320),
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {blobs.map((b) => (
        <motion.div
          key={b.id}
          className="absolute rounded-full blur-3xl opacity-45"
          style={{
            width: b.size,
            height: b.size,
            background: `conic-gradient(from 0deg, hsl(${b.h} 90% 70%), hsl(${
              (b.h + 80) % 360
            } 90% 65%), hsl(${(b.h + 160) % 360} 90% 70%))`,
          }}
          initial={{ x: `${b.x}vw`, y: `${b.y}vh`, scale: 0.95 }}
          animate={{
            x: ["0vw", "8vw", "-8vw", "0vw"].map((v) => `calc(${v} + ${b.x}vw)`),
            y: ["0vh", "-6vh", "6vh", "0vh"].map((v) => `calc(${v} + ${b.y}vh)`),
            rotate: [0, 120, 240, 360],
            scale: [0.96, 1.05, 0.98, 1],
          }}
          transition={{
            duration: rand(18, 26),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* soften with light overlay + grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.60),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.98),_rgba(15,23,42,1))]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.10)_1px,transparent_1px)] bg-[size:24px_24px] opacity-25" />
    </div>
  );
}

function ParticleField() {
  const particles = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        x: rand(0, 100),
        y: rand(0, 100),
        r: rand(0.6, 2.2),
        o: rand(0.2, 0.55),
        d: rand(14, 28),
      })),
    []
  );

  return (
    <svg className="absolute inset-0 h-full w-full opacity-70">
      {particles.map((p) => (
        <motion.circle
          key={p.id}
          cx={`${p.x}%`}
          cy={`${p.y}%`}
          r={p.r}
          fill="white"
          opacity={p.o}
          animate={{
            cy: [`${p.y}%`, `${p.y - 8}%`, `${p.y}%`],
            opacity: [p.o, p.o * 0.6, p.o],
          }}
          transition={{
            duration: p.d,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 120, damping: 12 });
  const sy = useSpring(ry, { stiffness: 120, damping: 12 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rx.set(((y / rect.height) - 0.5) * -10);
    ry.set(((x / rect.width) - 0.5) * 10);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX: sx,
        rotateY: sy,
        transformStyle: "preserve-3d",
      }}
      className="group relative rounded-3xl border border-white/50 bg-white/15 p-6 text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/80 hover:shadow-[0_0_60px_rgba(56,189,248,0.55)]"
    >
      <div
        className="pointer-events-none absolute inset-px rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(56,189,248,0.32), rgba(244,114,182,0.26))",
        }}
      />
      <div className="relative" style={{ transform: "translateZ(30px)" }}>
        {children}
      </div>
    </motion.div>
  );
}

function NeonButton({
  children,
  icon: Icon,
  href,
  onClick,
}: {
  children: React.ReactNode;
  icon?: React.ElementType;
  href?: string;
  onClick?: () => void;
}) {
  const btn = (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="relative inline-flex items-center gap-2 rounded-2xl border border-white/60 bg-gradient-to-r from-sky-500/85 via-cyan-400/85 to-fuchsia-500/85 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 backdrop-blur-xl hover:shadow-[0_0_50px_rgba(56,189,248,0.65)]"
    >
      {Icon && <Icon className="h-5 w-5" />}
      {children}
    </motion.button>
  );

  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {btn}
      </a>
    );
  return btn;
}

// Mac-style achievements window
function AchievementsBar() {
  const items = [
    { icon: Trophy, label: "AGI Hackathon", value: "Sentinel" },
    { icon: Trophy, label: "CalHacks", value: "Onboarly" },
    { icon: Trophy, label: "ACM Hackathon", value: "Learnify" },
    { icon: Building2, label: "Lab", value: "ASL" },
  ];

  return (
    <div className="relative rounded-3xl border border-white/55 bg-white/18 p-3 text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.55)]">
      <div className="mb-3 flex items-center gap-1 text-xs text-slate-500">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        <span className="ml-2 font-medium">Achievements</span>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map(({ icon: Icon, label, value }, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/70 bg-white/65 px-3 py-2.5 shadow-sm shadow-slate-900/10"
          >
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <Icon className="h-3.5 w-3.5" />
                <span className="truncate">{label}</span>
              </div>
              <span className="truncate text-xs font-semibold text-slate-900">
                {value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="relative z-20 mx-auto max-w-6xl px-6">
      <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="flex items-center gap-2 rounded-2xl border border-white/60 bg-white/20 px-4 py-2 text-xs font-medium text-slate-800 backdrop-blur-2xl shadow-sm shadow-slate-900/10">
          <Award className="h-3.5 w-3.5 text-amber-500" />
          Hackathon Wins: 3
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-white/60 bg-white/20 px-4 py-2 text-xs font-medium text-slate-800 backdrop-blur-2xl shadow-sm shadow-slate-900/10">
          <Layers className="h-3.5 w-3.5 text-fuchsia-500" />
          Projects Built: 13+
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-white/60 bg-white/20 px-4 py-2 text-xs font-medium text-slate-800 backdrop-blur-2xl shadow-sm shadow-slate-900/10">
          <MapPin className="h-3.5 w-3.5 text-sky-500" />
          {META.location}
        </div>
      </div>
    </div>
  );
}

// horizontally scrolling tech bar
function TechMarquee() {
  const items = [...TECH_STACK, ...TECH_STACK];

  return (
    <div className="relative z-20 mx-auto max-w-6xl px-6 pb-4">
      <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/14 backdrop-blur-2xl shadow-[0_16px_40px_rgba(15,23,42,0.45)]">
        <motion.div
          className="flex gap-4 py-3"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {items.map((t, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ====== GitHub Contributions Card (last 6 months) ======

type Contribution = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type GithubContributionsResponse = {
  total: Record<string, number>;
  contributions: Contribution[];
};

function levelToClass(level: number) {
  switch (level) {
    case 0:
      return "bg-slate-100/40 border-slate-200/70";
    case 1:
      return "bg-emerald-200/70 border-emerald-300/80";
    case 2:
      return "bg-emerald-300/80 border-emerald-400/80";
    case 3:
      return "bg-emerald-400/85 border-emerald-500/80";
    case 4:
    default:
      return "bg-emerald-500/90 border-emerald-600/90";
  }
}

function GithubActivityCard() {
  const [total, setTotal] = useState<number | null>(null);
  const [days, setDays] = useState<Contribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch(
          "https://github-contributions-api.jogruber.de/v4/Preet37?y=last"
        );
        if (!res.ok) throw new Error("failed");
        const data: GithubContributionsResponse = await res.json();

        if (cancelled) return;

        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        const recent = data.contributions.filter(
          (c) => new Date(c.date) >= sixMonthsAgo
        );

        const recentTotal = recent.reduce((acc, c) => acc + c.count, 0);

        setTotal(recentTotal);
        setDays(recent);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const squares = useMemo(() => days, [days]);

  return (
    <div className="rounded-3xl border border-white/60 bg-white/18 p-4 text-xs text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.55)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Github className="h-4 w-4 text-slate-800" />
          <div className="flex flex-col">
            <span className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Days I Code
            </span>
            <span className="text-xs font-semibold text-slate-900">
              GitHub activity · @Preet37
            </span>
          </div>
        </div>
        <a
          href="https://github.com/users/Preet37/contributions"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[11px] font-medium text-slate-800 shadow-sm hover:border-sky-300/80 hover:shadow-[0_0_30px_rgba(56,189,248,0.45)]"
        >
          View graph
        </a>
      </div>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div className="text-[11px] text-slate-600">
          {loading && "Loading contributions…"}
          {error && "Could not load contributions (API limit or offline)."}
          {!loading && !error && total !== null && (
            <span className="font-medium">
              {total.toLocaleString()} contributions in the last 6 months
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 overflow-x-hidden">
        <div className="inline-grid grid-flow-col auto-cols-[0.85rem] grid-rows-7 gap-1 pr-1">
          {squares.map((c) => (
            <div
              key={c.date}
              className={`h-3 w-3 rounded-[4px] border ${levelToClass(
                c.level
              )} hover:scale-[1.15] hover:border-sky-400 transition-transform`}
              title={`${c.date}: ${c.count} contribution${
                c.count === 1 ? "" : "s"
              }`}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-end gap-2 text-[10px] text-slate-500">
          <span>Less</span>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span
                key={lvl}
                className={`h-2 w-2 rounded-[3px] border ${levelToClass(lvl)}`}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}

// ====== Sections ======

function Nav() {
  return (
    <header className="relative z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -12, scale: 0.8 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 160,
              damping: 12,
            }}
            className="h-9 w-9 overflow-hidden rounded-2xl border border-white/70 bg-slate-900/80 shadow-lg shadow-sky-900/40"
          >
            {/* avatar image from public/ */}
            <img
              src="/preet-avatar.jpg"
              alt="Preet Karia"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
        <nav className="hidden items-center gap-2 md:flex">
          {NAV.map((n) => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              className="rounded-full px-3 py-1.5 text-sm text-slate-50/90 hover:bg-white/16 hover:text-white hover:shadow-[0_0_30px_rgba(148,163,184,0.65)]"
            >
              {n}
            </a>
          ))}
          {/* Resume button uses META.resume */}
          <NeonButton icon={FileText} href={META.resume}>
            Resume
          </NeonButton>
        </nav>
      </div>
    </header>
  );
}

// Hero right column
function HeroRig() {
  const BUILD_QUEUE = [
    {
      name: "Sentinel",
      stage: "Product-ready",
      progress: 92,
    },
    {
      name: "FlowPilot",
      stage: "In-progress",
      progress: 68,
    },
    {
      name: "DiffyBot",
      stage: "Research",
      progress: 54,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 130,
        damping: 14,
      }}
      className="relative"
    >
      <div className="absolute -inset-4 rounded-[30px] bg-gradient-to-r from-sky-300/26 via-cyan-300/22 to-fuchsia-300/24 blur-2xl" />
      <div className="relative space-y-4">
        <AchievementsBar />
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Agent console */}
          <div className="rounded-3xl border border-white/55 bg-slate-950/92 p-4 text-xs text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,0.95)]">
            <div className="mb-2 flex items-center gap-2 text-[11px] text-sky-200">
              <Sparkles className="h-3.5 w-3.5" />
              Agent Console
            </div>
            <div className="space-y-1 font-mono">
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                ▶ stack: robotics • ai/ml
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.25 }}
              >
                ✔ languages: {"{"}python, c++, verilog, typescript{"}"}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                ⚙ focus: agents + autonomy
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.55 }}
              >
                ✅ tools: ros2, realsense, fpga
              </motion.div>
            </div>
          </div>
          {/* Build queue */}
          <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-sky-950 via-slate-950 to-fuchsia-950 p-3 text-xs text-slate-100 shadow-[0_18px_60px_rgba(15,23,42,1)]">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-200">
              <span className="flex items-center gap-1">
                <Rocket className="h-3.5 w-3.5 text-fuchsia-300" />
                Build Queue
              </span>
              <span className="text-slate-300">Current focus</span>
            </div>
            <div className="space-y-2 rounded-2xl border border-white/15 bg-slate-900/70 p-3">
              {BUILD_QUEUE.map((b, i) => (
                <div key={b.name} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-100">
                    <span>{b.name}</span>
                    <span className="text-slate-300">{b.stage}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-700/80">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${b.progress}%` }}
                      transition={{
                        duration: 1.2,
                        delay: 0.15 * i,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-sky-400 to-fuchsia-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* GitHub contributions / Days I Code */}
        <GithubActivityCard />
      </div>
    </motion.div>
  );
}

function Hero() {
  const HEADLINE_WORDS = ["agentic", "embedded", "robotic"];
  const BUTTON_WORDS = [
    "robots",
    "agents",
    "infra",
    "autonomy",
    "sensors",
    "systems",
  ];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIdx((v) => (v + 1) % HEADLINE_WORDS.length),
      2600
    );
    return () => clearInterval(id);
  }, []);

  const handleScrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative z-20 mx-auto max-w-6xl px-6 pt-6 pb-10"
    >
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="text-sm font-medium text-slate-50/90">
            {HERO.role}
          </div>
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">
            <span className="block">Building</span>
            <span className="relative inline-block pb-1 align-baseline">
              <AnimatePresence mode="wait">
                <motion.span
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="bg-gradient-to-r from-sky-300 via-cyan-200 to-fuchsia-300 bg-clip-text text-transparent"
                >
                  {HEADLINE_WORDS[idx]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            systems for the real world.
          </h1>
          <p className="max-w-xl text-sm text-slate-100/90 md:text-base">
            {HERO.bio}
          </p>
          <div className="flex flex-wrap gap-2">
            {HERO.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/70 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {HERO.stats.map((s, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/60 bg-white/75 p-4 text-slate-900 shadow-sm backdrop-blur-2xl"
              >
                <div className="text-xs font-medium text-slate-500">
                  {s.label}
                </div>
                <div className="text-xl font-semibold">{s.val}</div>
                <motion.div
                  className="mt-3 h-1.5 w-full rounded bg-slate-200"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.15 * i,
                  }}
                  style={{ transformOrigin: "left" }}
                />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <NeonButton icon={Github} href="https://github.com/Preet37">
              Open GitHub
            </NeonButton>
            <button
              onClick={handleScrollToProjects}
              className="group inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur-2xl hover:bg-white hover:shadow-[0_0_40px_rgba(148,163,184,0.6)]"
            >
              <TerminalSquare className="h-5 w-5" />
              <span>build&nbsp;</span>
              <span>{"{"}</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={`btn-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mx-1"
                >
                  {BUTTON_WORDS[idx % BUTTON_WORDS.length]}
                </motion.span>
              </AnimatePresence>
              <span>{"}"}</span>
            </button>
          </div>
        </div>
        <HeroRig />
      </div>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="relative z-20 mx-auto max-w-6xl px-6 py-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex items-center gap-2 text-slate-100"
      >
        <Stars className="h-4 w-4" />
        <span className="text-xs uppercase tracking-[0.25em] text-slate-200/80">
          Featured Projects
        </span>
      </motion.div>
      <div className="grid gap-6 md:grid-cols-2">
        {FEATURED.map((p, idx) => (
          <TiltCard key={idx}>
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + idx,
                  ease: "easeInOut",
                }}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/70 bg-white/65 text-slate-900 shadow-sm"
              >
                {p.icon}
              </motion.div>
              <div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-700">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

// ====== Archive Modal ======

function ProjectModal({
  project,
  onClose,
}: {
  project: ArchiveProject;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/80 backdrop-blur-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ y: 20, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className="relative mx-4 max-h-[80vh] w-full max-w-2xl overflow-hidden rounded-[32px] border border-white/60 bg-slate-900/90 p-6 text-slate-50 backdrop-blur-3xl shadow-[0_24px_80px_rgba(15,23,42,0.9)]"
        >
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-white/70 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-50 shadow-sm hover:border-sky-300/80"
          >
            Close
          </button>
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-4 w-4 text-slate-200" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-slate-300">
              Project Detail
            </span>
          </div>
          <h3 className="text-xl font-semibold text-slate-50">
            {project.name}
          </h3>
          <p className="text-sm text-slate-300">{project.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-900">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white px-2.5 py-0.5 shadow border border-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-4 space-y-3 text-sm text-slate-100">
            <p className="font-medium">{project.summary}</p>
            <p className="text-slate-200">{project.details}</p>
            <div>
              <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                <CircleCheck className="h-3.5 w-3.5 text-emerald-400" />
                What I built
              </div>
              <ul className="list-disc space-y-1 pl-5">
                {project.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          {project.github && (
            <div className="mt-5">
              <NeonButton icon={Github} href={project.github}>
                View on GitHub
              </NeonButton>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Archive() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ArchiveProject | null>(null);

  const filtered = ARCHIVE.filter((p) =>
    (p.name + p.subtitle + p.tech.join(" "))
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <section
      id="experience"
      className="relative z-20 mx-auto max-w-6xl px-6 py-10"
    >
      <div className="mb-4 text-center text-slate-100">
        <h2 className="text-xl font-semibold">All Projects</h2>
        <p className="text-sm text-slate-200/80">
          A complete archive of research, hackathons, and engineering builds.
        </p>
      </div>
      <div className="rounded-[32px] border border-white/60 bg-white/20 p-4 text-slate-900 shadow-[0_18px_60px_rgba(15,23,42,0.8)] backdrop-blur-3xl md:p-6">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2 text-slate-600">
            <Layers className="h-4 w-4" />
            <span className="text-xs uppercase tracking-[0.25em]">
              Project Archive
            </span>
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects…"
            className="w-full rounded-2xl border border-slate-200 bg-white/90 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 md:w-64"
          />
        </div>
        <div className="grid gap-3 md:gap-4">
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.25,
                delay: i * 0.02,
              }}
              className="flex w-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-slate-50/80 p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300/90 hover:bg-white/95 hover:shadow-[0_0_50px_rgba(56,189,248,0.5)] md:flex-row md:items-center"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-sm font-semibold text-slate-900">
                    {p.name}
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </div>
                <div className="text-xs text-slate-500">{p.subtitle}</div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-0 md:justify-end">
                <div className="flex flex-wrap gap-1 text-[11px] font-semibold text-slate-700">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white px-2 py-0.5 shadow border border-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="ml-0 md:ml-3 inline-flex items-center gap-1 rounded-full border border-sky-300/80 bg-sky-50 px-3 py-1 text-[11px] font-semibold text-sky-700 shadow-sm">
                  <BookOpen className="h-3.5 w-3.5" />
                  Learn more
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function ResearchSection() {
  return (
    <section
      id="research"
      className="relative z-20 mx-auto max-w-6xl px-6 py-10"
    >
      <div className="mb-4 flex items-center gap-2 text-slate-100">
        <BrainCircuit className="h-4 w-4" />
        <span className="text-xs uppercase tracking-[0.25em] text-slate-200/80">
          Research
        </span>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 rounded-3xl border border-white/60 bg-white/75 p-5 text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.8)]">
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Lab
          </div>
          <div className="text-sm font-semibold text-slate-900">
            {RESEARCH.lab}
          </div>
          <div className="mt-4 text-xs text-slate-700">
            Stack: {RESEARCH.stack}
          </div>
        </div>
        <div className="md:col-span-2 space-y-4">
          {RESEARCH.topics.map((t) => (
            <div
              key={t.title}
              className="rounded-3xl border border-white/60 bg-white/85 p-5 text-sm text-slate-900 backdrop-blur-2xl shadow-[0_16px_50px_rgba(15,23,42,0.8)]"
            >
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                <CircleCheck className="h-3.5 w-3.5 text-emerald-500" />
                {t.title}
              </div>
              <p className="text-slate-800">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HackathonsSection() {
  return (
    <section
      id="hackathons"
      className="relative z-20 mx-auto max-w-6xl px-6 py-10"
    >
      <div className="mb-4 flex items-center gap-2 text-slate-100">
        <Trophy className="h-4 w-4" />
        <span className="text-xs uppercase tracking-[0.25em] text-slate-200/80">
          Hackathons
        </span>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/60 bg-white/80 p-5 text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.8)]">
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
            Wins
          </div>
          <ul className="space-y-2 text-sm">
            {HACKS.wins.map((w) => (
              <li key={w.event} className="flex flex-col">
                <span className="font-semibold text-slate-900">
                  {w.event} · {w.year}
                </span>
                <span className="text-slate-700">{w.project}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/60 bg-white/80 p-5 text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.8)]">
          <div className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-600">
            Also built at
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            {HACKS.participated.map((h) => (
              <span
                key={h}
                className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-800"
              >
                {h}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-700">
            I treat hackathons like live-fire product sprints: ship something
            ambitious in 24–48 hours, validate, then decide whether it should
            live on as a real product or research direction.
          </p>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-20 mx-auto max-w-6xl px-6 py-10"
    >
      <div className="mb-4 flex items-center gap-2 text-slate-100">
        <Users className="h-4 w-4" />
        <span className="text-xs uppercase tracking-[0.25em] text-slate-200/80">
          About
        </span>
      </div>
      <div className="rounded-3xl border border-white/70 bg-white/80 p-6 text-slate-900 backdrop-blur-2xl shadow-[0_18px_60px_rgba(15,23,42,0.7)]">
        <h2 className="text-lg font-semibold text-slate-900">
          {ABOUT.name}
        </h2>
        <p className="text-sm text-slate-600">{ABOUT.subtitle}</p>
        <div className="mt-4 space-y-3 text-sm text-slate-800">
          <p>{ABOUT.t1}</p>
          <p>{ABOUT.t2}</p>
          <p>{ABOUT.t3}</p>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-20 mx-auto max-w-6xl px-6 py-10"
    >
      <div className="rounded-[32px] border border-white/70 bg-white/85 p-6 text-slate-900 backdrop-blur-2xl shadow-[0_24px_80px_rgba(15,23,42,0.9)]">
        <div className="mb-4 flex items-center gap-2 text-slate-700">
          <Mail className="h-4 w-4" />
          <span className="text-xs uppercase tracking-[0.25em] text-slate-600">
            Contact
          </span>
        </div>
        <h2 className="text-xl font-semibold text-slate-900">
          {CONTACT.headline}
        </h2>
        <p className="mt-1 text-sm text-slate-800">{CONTACT.text}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {CONTACT.links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-xl hover:border-sky-300/80 hover:shadow-[0_0_40px_rgba(56,189,248,0.55)]"
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </a>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-600">
          <span>{CONTACT.system}</span>
          <span>{CONTACT.footer}</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    document.title = META.title;
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <BackgroundBlobs />
      <ParticleField />
      <CursorGlow />
      <div className="relative z-20">
        <Nav />
        <main className="pb-16">
          <Hero />
          <StatusBar />
          <TechMarquee />
          <FeaturedProjects />
          <Archive />
          <ResearchSection />
          <HackathonsSection />
          <AboutSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
