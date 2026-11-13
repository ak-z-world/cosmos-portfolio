"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Sparkles,
  Zap,
  ShieldCheck,
  Server,
  Cpu,
  Monitor,
  Database,
  Radio,
  Cloud,
  Lock,
  Wrench,
  ArrowRight,
  X,
  CheckCircle2,
  Code2,
  Box,
  Terminal,
} from "lucide-react";
import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiNodedotjs,
  SiGoogle,
  SiOpenai,
  SiLangchain,
  SiHuggingface,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiJenkins,
  SiNginx,
  SiLinux,
  SiJsonwebtokens,
  SiAuth0,
} from "react-icons/si";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";

interface SkillItem {
  name: string;
  useCase: string;
  tag: string;
}

interface CategoryRow {
  id: string;
  title: string;
  subtitle: string;
  sidebarCategory: string;
  icon: any;
  iconColor: string;
  iconBg: string;
  previewIcons: { name: string; icon: any; color: string; bg: string }[];
  moreCount: number;
  moreList: string[];
  fullSkills: SkillItem[];
  productionHighlight: string;
}

const CATEGORY_ROWS: CategoryRow[] = [
  {
    id: "backend-apis",
    title: "Backend & APIs",
    subtitle: "Scalable, secure, and API-first backends",
    sidebarCategory: "backend",
    icon: Server,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    previewIcons: [
      { name: "Python", icon: SiPython, color: "text-blue-500", bg: "bg-blue-50" },
      { name: "Django", icon: SiDjango, color: "text-emerald-700", bg: "bg-emerald-50" },
      { name: "FastAPI", icon: SiFastapi, color: "text-teal-500", bg: "bg-teal-50" },
      { name: "Node.js", icon: SiNodedotjs, color: "text-emerald-600", bg: "bg-emerald-50" },
    ],
    moreCount: 4,
    moreList: ["Celery", "REST Framework", "AsyncIO", "GraphQL"],
    productionHighlight: "Engineered sub-100ms API backends with strict tenant isolation and zero N+1 database bottlenecks.",
    fullSkills: [
      { name: "Python (AsyncIO / OOP)", useCase: "Core language for high-throughput microservices and data pipelines", tag: "Core" },
      { name: "Django & Django REST", useCase: "Multi-tenant platforms, ORM optimization, RBAC security, and scalable APIs", tag: "Core" },
      { name: "FastAPI", useCase: "Asynchronous microservices, WebSocket handlers, and streaming LLM payloads", tag: "Production" },
      { name: "Celery & Redis Queues", useCase: "Decoupled asynchronous background workers and scheduled batch cron jobs", tag: "Production" },
    ],
  },
  {
    id: "ai-genai",
    title: "AI & GenAI",
    subtitle: "LLMs, RAG pipelines, and AI agents",
    sidebarCategory: "ai",
    icon: Sparkles,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-50",
    previewIcons: [
      { name: "Google / Gemini", icon: SiGoogle, color: "text-red-500", bg: "bg-red-50" },
      { name: "LangChain", icon: SiLangchain, color: "text-emerald-600", bg: "bg-emerald-50" },
      { name: "Ollama / Llama", icon: SiHuggingface, color: "text-amber-500", bg: "bg-amber-50" },
      { name: "OpenAI", icon: SiOpenai, color: "text-slate-900", bg: "bg-slate-100" },
    ],
    moreCount: 4,
    moreList: ["CrewAI", "ChromaDB", "Vector RAG", "Prompt Guardrails"],
    productionHighlight: "Shipped deterministic multi-agent swarms with tool-calling capabilities and dual-model fallback architectures.",
    fullSkills: [
      { name: "Multi-Agent Swarms (CrewAI)", useCase: "Hierarchical agent coordination for lead enrichment and automated drafting", tag: "Production" },
      { name: "Enterprise Vector RAG", useCase: "Semantic chunking, ChromaDB vector indexing, and multi-stage re-ranking", tag: "Production" },
      { name: "Dual-Model Fallback", useCase: "Gemini & Groq load-balancing with automated fallback and cost throttling", tag: "Production" },
      { name: "Structured Outputs & Guardrails", useCase: "Strict JSON schema validation preventing non-deterministic model drift", tag: "Advanced" },
    ],
  },
  {
    id: "frontend-ui",
    title: "Frontend & UI",
    subtitle: "Modern, responsive and performant UIs",
    sidebarCategory: "frontend",
    icon: Monitor,
    iconColor: "text-sky-600",
    iconBg: "bg-sky-50",
    previewIcons: [
      { name: "React", icon: SiReact, color: "text-sky-500", bg: "bg-sky-50" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900", bg: "bg-slate-100" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500", bg: "bg-cyan-50" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-600", bg: "bg-blue-50" },
    ],
    moreCount: 3,
    moreList: ["React Native", "Framer Motion", "Zustand"],
    productionHighlight: "Crafted sleek dashboard interfaces, real-time WebSocket feeds, and cross-platform mobile client components.",
    fullSkills: [
      { name: "Next.js 14 & React 18", useCase: "App Router, Server and Client Components, fast SSR, and hydration", tag: "Production" },
      { name: "TypeScript", useCase: "Type-safe interfaces, predictable runtime state, and modular component contracts", tag: "Production" },
      { name: "Tailwind CSS", useCase: "Responsive utility styling, design system tokens, and micro-animations", tag: "Core" },
      { name: "React Native", useCase: "Mobile app interfaces, native call tracking integration, and audio recording", tag: "Working" },
    ],
  },
  {
    id: "data-storage",
    title: "Data & Storage",
    subtitle: "Relational, NoSQL, cache and vector search",
    sidebarCategory: "data",
    icon: Database,
    iconColor: "text-blue-700",
    iconBg: "bg-blue-50",
    previewIcons: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-600", bg: "bg-blue-50" },
      { name: "MongoDB", icon: SiMongodb, color: "text-emerald-500", bg: "bg-emerald-50" },
      { name: "Redis", icon: SiRedis, color: "text-red-500", bg: "bg-red-50" },
      { name: "ChromaDB", icon: Database, color: "text-indigo-600", bg: "bg-indigo-50" },
    ],
    moreCount: 2,
    moreList: ["PGVector", "SQLite"],
    productionHighlight: "Eliminated relational query bottlenecks, tuned composite indexes, and implemented sub-millisecond in-memory caching.",
    fullSkills: [
      { name: "PostgreSQL & Query Profiling", useCase: "Complex relational schemas, EXPLAIN ANALYZE profiling, and indexing", tag: "Core" },
      { name: "Redis Caching & Pub/Sub", useCase: "In-memory caching, atomic distributed locks, and real-time live leaderboards", tag: "Core" },
      { name: "ChromaDB & Vector Stores", useCase: "High-density vector embeddings for semantic document search and similarity", tag: "Production" },
      { name: "Multi-Tenant Schema Isolation", useCase: "Architecting partitioned multi-tenant databases with zero data leakage", tag: "Production" },
    ],
  },
  {
    id: "realtime-media",
    title: "Real-time & Media",
    subtitle: "Live classes, video, voice and real-time communication",
    sidebarCategory: "realtime",
    icon: Radio,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
    previewIcons: [
      { name: "Django Channels", icon: SiDjango, color: "text-emerald-700", bg: "bg-emerald-50" },
      { name: "WebRTC", icon: Radio, color: "text-rose-500", bg: "bg-rose-50" },
      { name: "WebSockets", icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
      { name: "FastAPI Sockets", icon: SiFastapi, color: "text-teal-500", bg: "bg-teal-50" },
    ],
    moreCount: 1,
    moreList: ["Sarvam AI / STT-TTS"],
    productionHighlight: "Constructed sub-500ms voice pipelines and sub-20ms multiplayer synchronized quiz synchronization.",
    fullSkills: [
      { name: "FastAPI WebSockets", useCase: "Low-overhead bidirectional client-server streaming for live platforms", tag: "Production" },
      { name: "Conversational Voice AI", useCase: "Sarvam AI, Vobiz, and Groq STT → LLM → TTS audio chunk pre-buffering", tag: "Production" },
      { name: "Live Multiplayer Sync", useCase: "Synchronized question reveals and instantaneous live leaderboard broadcasts", tag: "Production" },
      { name: "WebRTC Audio Channels", useCase: "Real-time call recording, audio ingestion, and media stream pipelines", tag: "Advanced" },
    ],
  },
  {
    id: "devops-deployment",
    title: "DevOps & Deployment",
    subtitle: "Containerized, automated and production-ready",
    sidebarCategory: "devops",
    icon: Cloud,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    previewIcons: [
      { name: "Docker", icon: SiDocker, color: "text-blue-500", bg: "bg-blue-50" },
      { name: "CI/CD & Jenkins", icon: SiJenkins, color: "text-red-500", bg: "bg-red-50" },
      { name: "Nginx", icon: SiNginx, color: "text-emerald-600", bg: "bg-emerald-50" },
      { name: "Linux Server", icon: SiLinux, color: "text-amber-600", bg: "bg-amber-50" },
    ],
    moreCount: 4,
    moreList: ["Docker Compose", "Ubuntu Server", "Systemd", "SSL/TLS"],
    productionHighlight: "Full deployment automation: multi-stage Docker builds, Nginx reverse proxies, and automated zero-downtime releases.",
    fullSkills: [
      { name: "Docker & Docker Compose", useCase: "Multi-stage builds, isolated network bridges, and environment parity", tag: "Core" },
      { name: "Linux Server Hardening", useCase: "Ubuntu servers, SSH key auth, daemon supervision via systemd, and UFW firewalls", tag: "Core" },
      { name: "Nginx Reverse Proxy", useCase: "SSL termination, HTTP/2 multiplexing, rate-limiting, and WebSocket buffering", tag: "Core" },
      { name: "CI/CD Pipelines", useCase: "Automated linting, test suites, container builds, and production deployment hooks", tag: "Production" },
    ],
  },
  {
    id: "security-auth",
    title: "Security & Auth",
    subtitle: "Authentication, authorization and secure multi-tenancy",
    sidebarCategory: "security",
    icon: ShieldCheck,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    previewIcons: [
      { name: "JWT", icon: SiJsonwebtokens, color: "text-pink-500", bg: "bg-pink-50" },
      { name: "Auth0 / OAuth", icon: SiAuth0, color: "text-amber-600", bg: "bg-amber-50" },
      { name: "RBAC", icon: Lock, color: "text-blue-600", bg: "bg-blue-50" },
      { name: "Data Encryption", icon: ShieldCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
    ],
    moreCount: 1,
    moreList: ["OWASP Top 10"],
    productionHighlight: "Implemented multi-tier RBAC authorization, secure token rotation, and OWASP Top 10 compliant application defenses.",
    fullSkills: [
      { name: "OWASP Top 10 Defense", useCase: "SQL injection mitigation, CSRF tokens, strict CORS, and rate limiting", tag: "Core" },
      { name: "Multi-Tier RBAC", useCase: "Hierarchical permissions, cross-tenant isolation, and resource-level access control", tag: "Core" },
      { name: "JWT & Refresh Tokens", useCase: "Cryptographically signed stateless tokens with secure automated rotation", tag: "Production" },
      { name: "Data Sanitization & Encryption", useCase: "At-rest encryption, TLS in transit, and sensitive field masking", tag: "Production" },
    ],
  },
];

export default function SkillsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activeModalCategory, setActiveModalCategory] = useState<CategoryRow | null>(null);

  const sidebarFilters = [
    { id: "all", label: "All Skills", icon: Layers },
    { id: "backend", label: "Backend", icon: Server },
    { id: "ai", label: "AI & GenAI", icon: Sparkles },
    { id: "frontend", label: "Frontend", icon: Monitor },
    { id: "data", label: "Data & Storage", icon: Database },
    { id: "realtime", label: "Real-time & Media", icon: Radio },
    { id: "devops", label: "DevOps & Deployment", icon: Cloud },
    { id: "security", label: "Security & Auth", icon: ShieldCheck },
    { id: "tools", label: "Tools & Others", icon: Wrench },
  ];

  const displayedRows =
    selectedFilter === "all"
      ? CATEGORY_ROWS
      : selectedFilter === "tools"
      ? CATEGORY_ROWS.filter((r) => r.id === "devops-deployment" || r.id === "backend-apis")
      : CATEGORY_ROWS.filter((r) => r.sidebarCategory === selectedFilter);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      <Nav />

      <main className="flex-1 pt-28 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* ─────────────────────────────────────────────────────────────
              HERO SECTION: MY TECHNICAL SKILLSET & 3D ISOMETRIC CARDS
          ───────────────────────────────────────────────────────────── */}
          <section className="relative pt-4 md:pt-8">
            <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-blue-100/50 rounded-full blur-[110px] -z-10 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Heading & 4 Capability Badges */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>Skills</span>
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]"
                >
                  My Technical <br />
                  <span className="text-blue-600">Skillset</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal"
                >
                  A practical toolkit to design, build, deploy, and scale production
                  systems — from AI and backend to real-time and DevOps.
                </motion.p>

                {/* 4 Feature Badges in a Horizontal Row */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block leading-tight">
                        Full-Stack Development
                      </span>
                      <span className="text-[11px] text-slate-500">Build end-to-end systems</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block leading-tight">
                        AI &amp; GenAI
                      </span>
                      <span className="text-[11px] text-slate-500">LLMs, RAG, Agents</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-sky-50 text-sky-600">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block leading-tight">
                        Production &amp; DevOps
                      </span>
                      <span className="text-[11px] text-slate-500">Deploy, scale, and monitor</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block leading-tight">
                        Security &amp; Reliability
                      </span>
                      <span className="text-[11px] text-slate-500">Auth, isolation, and stability</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: 3D Floating Frosted Isometric Code Layers */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

                  <div
                    className="relative w-52 h-52 sm:w-60 sm:h-60"
                    style={{
                      transform: "rotateX(58deg) rotateZ(-45deg)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-3xl bg-blue-600/35 border border-blue-400/50 shadow-2xl"
                      style={{ transform: "translateZ(0px)" }}
                    />
                    <div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-500/40 to-sky-300/30 backdrop-blur-md border border-white/60 shadow-2xl"
                      style={{ transform: "translateZ(40px)" }}
                    />
                    <div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/95 via-blue-50/90 to-blue-200/70 backdrop-blur-lg border border-white shadow-2xl flex items-center justify-center"
                      style={{ transform: "translateZ(80px)" }}
                    >
                      <div className="text-blue-600 font-mono font-black text-3xl tracking-widest drop-shadow-md">
                        &lt; / &gt;
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              MAIN SECTION: SIDEBAR FILTERS & CATEGORY ROWS
          ───────────────────────────────────────────────────────────── */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">

            {/* LEFT SIDEBAR: FILTERS */}
            <div className="lg:col-span-3 space-y-2 sticky top-24">
              <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase block mb-3 pl-2">
                Skill Domain
              </span>

              <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                {sidebarFilters.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = selectedFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedFilter(tab.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold tracking-wide transition-all whitespace-nowrap lg:whitespace-normal w-full text-left group ${
                        isActive
                          ? "bg-blue-100/80 text-blue-700 shadow-xs border border-blue-200/80 font-bold"
                          : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-blue-700" : "text-slate-400 group-hover:text-slate-600"}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: CATEGORY ROWS */}
            <div className="lg:col-span-9 space-y-4">
              <AnimatePresence mode="popLayout">
                {displayedRows.map((row, idx) => {
                  const RowIcon = row.icon;
                  return (
                    <motion.div
                      key={row.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      onClick={() => setActiveModalCategory(row)}
                      className="group flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-xs hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer"
                    >
                      {/* Left: Category Icon, Title & Subtitle */}
                      <div className="flex items-center gap-4 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-2xl ${row.iconBg} ${row.iconColor} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200`}
                        >
                          <RowIcon className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {row.title}
                          </h3>
                          <p className="text-xs text-slate-500 truncate mt-0.5 font-normal">
                            {row.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Right: Tech Icon Pills & More Badge & Arrow */}
                      <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0 pt-2 md:pt-0">
                        {/* 4 Preview Icons */}
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          {row.previewIcons.map((t) => {
                            const TIcon = t.icon;
                            return (
                              <div
                                key={t.name}
                                title={t.name}
                                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${t.bg} border border-slate-200/80 flex items-center justify-center shadow-xs hover:scale-110 hover:border-blue-300 transition-all duration-200`}
                              >
                                <TIcon className={`w-5 h-5 ${t.color}`} />
                              </div>
                            );
                          })}
                        </div>

                        {/* +X More Pill */}
                        <span className="px-2.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 font-mono text-[11px] font-bold border border-blue-200/70 hover:bg-blue-100 transition-colors">
                          +{row.moreCount} more
                        </span>

                        {/* Right Arrow */}
                        <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors text-slate-400 ml-1">
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              BOTTOM SECTION: HOW I USE THESE SKILLS (MY PROFICIENCY)
          ───────────────────────────────────────────────────────────── */}
          <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xs space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Title */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>My Proficiency</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  How I Use <br className="hidden sm:inline" />
                  These Skills
                </h3>
              </div>

              {/* Right 3 Proficiency Level Cards */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Core */}
                <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-600" />
                    <h4 className="text-base font-bold text-slate-900">Core</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Used daily in production
                  </p>
                  <p className="text-[11px] font-mono text-blue-700 pt-1 leading-snug">
                    (Django, DRF, PostgreSQL, Docker)
                  </p>
                </div>

                {/* Advanced */}
                <div className="p-5 rounded-2xl bg-sky-50/50 border border-sky-100 hover:border-sky-300 hover:bg-sky-50 transition-all duration-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border-2 border-sky-600 bg-sky-100" />
                    <h4 className="text-base font-bold text-slate-900">Advanced</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Shipped in multiple products
                  </p>
                  <p className="text-[11px] font-mono text-sky-700 pt-1 leading-snug">
                    (FastAPI, React, Redis, RAG)
                  </p>
                </div>

                {/* Working */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 hover:bg-slate-100/50 transition-all duration-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full border-2 border-slate-400 bg-white" />
                    <h4 className="text-base font-bold text-slate-900">Working</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    Applied in projects &amp; research
                  </p>
                  <p className="text-[11px] font-mono text-slate-600 pt-1 leading-snug">
                    (LangGraph, LoRA, Pinecone)
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* Interactive Skill Category Modal */}
      <AnimatePresence>
        {activeModalCategory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveModalCategory(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div className="space-y-1.5 pr-8">
                  <span className="text-xs font-mono font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                    Domain Overview
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {activeModalCategory.title}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {activeModalCategory.subtitle}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
                  <span className="text-xs text-blue-700 font-bold uppercase tracking-wider block mb-1">
                    Production Track Record
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {activeModalCategory.productionHighlight}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Core Technologies &amp; Deliverables
                  </h4>
                  <div className="space-y-2.5">
                    {activeModalCategory.fullSkills.map((sk, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <h5 className="text-sm font-bold text-slate-900">{sk.name}</h5>
                          <p className="text-xs text-slate-600">{sk.useCase}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white border border-slate-200 text-blue-700 flex-shrink-0">
                          {sk.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Additional Tools In This Domain
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalCategory.moreList.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-medium text-slate-800"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveModalCategory(null)}
                    className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold"
                  >
                    Close
                  </button>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
                  >
                    Discuss This Tech Stack →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
