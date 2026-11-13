"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Layers,
  Cpu,
  Zap,
  GraduationCap,
  FileText,
  Video,
  Mic,
  Cross,
  PlusCircle,
  Play,
  Trophy,
  CheckCircle2,
  X,
  Database,
  Server,
  Activity,
  Box,
  Users,
} from "lucide-react";
import {
  SiDjango,
  SiPostgresql,
  SiRedis,
  SiFastapi,
  SiOpenai,
  SiDocker,
  SiReact,
} from "react-icons/si";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";

interface ProjectItem {
  number: string;
  id: string;
  title: string;
  category: "all" | "ai" | "crm" | "edtech" | "media" | "health";
  desc: string;
  tags: { name: string; icon?: any }[];
  graphicType: "crm" | "lms" | "quiz" | "resume" | "video" | "voice" | "hms";
  metrics: { stat: string; label: string };
  highlights: string[];
}

const ALL_PROJECTS: ProjectItem[] = [
  {
    number: "01",
    id: "crm",
    title: "Multi-Agent CRM Platform",
    category: "crm",
    desc: "An agentic, multi-tenant CRM with AI agents for lead management, follow-ups, content generation, and automation.",
    tags: [
      { name: "Django", icon: SiDjango },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "RAG" },
      { name: "AI Agents", icon: Sparkles },
    ],
    graphicType: "crm",
    metrics: { stat: "92%", label: "Autonomous Follow-Up Rate" },
    highlights: [
      "Event-driven multi-agent swarm coordinating automated lead scoring and personalized drafting",
      "Strict schema-level multi-tenant isolation with zero data bleed across accounts",
      "Vector RAG pipeline indexing historical customer communications for contextual precision",
      "Asynchronous Celery workers handling bulk communications without queue starvation",
    ],
  },
  {
    number: "02",
    id: "lms",
    title: "LMS Platform",
    category: "edtech",
    desc: "A full-featured learning management system with courses, live classes, webinars, assessments, and certifications.",
    tags: [
      { name: "Django", icon: SiDjango },
      { name: "DRF" },
      { name: "Channels" },
      { name: "WebRTC" },
    ],
    graphicType: "lms",
    metrics: { stat: "<100ms", label: "API Response Profile" },
    highlights: [
      "Eliminated all N+1 query bottlenecks through select_related and prefetch_related refactors",
      "Real-time video session orchestration and automated assessment grading engines",
      "Custom multi-tier RBAC system with deep permission validation and OWASP Top 10 compliance",
      "Inbound/outbound call logging with audio recording and immutable audit streams",
    ],
  },
  {
    number: "03",
    id: "quiz",
    title: "Live Quiz SaaS",
    category: "edtech",
    desc: "A real-time, gamified quiz platform with leaderboards, analytics, and large-scale participant support.",
    tags: [
      { name: "Django", icon: SiDjango },
      { name: "WebSockets" },
      { name: "Redis", icon: SiRedis },
      { name: "Real-time" },
    ],
    graphicType: "quiz",
    metrics: { stat: "<20ms", label: "WebSocket Sync Latency" },
    highlights: [
      "Redis Pub/Sub backed WebSocket connection pooling across distributed app nodes",
      "In-memory real-time leaderboard aggregation with atomic Redis sorted sets",
      "Synchronized question countdown reveals with sub-20ms broadcast latency",
      "Graceful disconnect recovery preserving live contestant scores and streak states",
    ],
  },
  {
    number: "04",
    id: "resume",
    title: "AI Resume Builder",
    category: "ai",
    desc: "AI-powered resume parsing, ATS scoring, content suggestions, and PDF generation using Gemini and Ollama.",
    tags: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Gemini" },
      { name: "Ollama" },
      { name: "WeasyPrint" },
    ],
    graphicType: "resume",
    metrics: { stat: "40%", label: "Inference Cost Reduction" },
    highlights: [
      "Section-aware extraction using Llama Parser and dual-model fallback (Gemini & Groq)",
      "High-precision ATS scoring engine matching candidate vectors against job descriptions",
      "Token-throttling optimization pipeline slashing per-request inference expenditure",
      "Automated server-side pixel-perfect PDF rendering with WeasyPrint",
    ],
  },
  {
    number: "05",
    id: "content-video-ai",
    title: "Content & Video AI Platform",
    category: "media",
    desc: "A multi-agent content platform to generate scripts, blogs, and videos using Generative AI.",
    tags: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Ollama" },
      { name: "Gemini" },
      { name: "Content AI", icon: Sparkles },
    ],
    graphicType: "video",
    metrics: { stat: "13", label: "Coordinated Agent Runtimes" },
    highlights: [
      "Orchestration of 3 primary agents and 10 specialized sub-agents for multi-format copy generation",
      "Autonomous tool-use and persistent memory state handling parallel research pipelines",
      "Analytical RAG agents scraping live trend feeds to maximize content virality and ROI",
      "Deterministic output formatting with sub-second streaming responses",
    ],
  },
  {
    number: "06",
    id: "voice",
    title: "Voice AI Platform",
    category: "ai",
    desc: "A real-time, natural voice conversation platform with STT, LLM, and TTS integration.",
    tags: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "Ollama" },
      { name: "WebRTC" },
      { name: "TTS / STT" },
    ],
    graphicType: "voice",
    metrics: { stat: "<500ms", label: "End-to-End Voice Latency" },
    highlights: [
      "Sub-500ms streaming latency across the STT → LLM → TTS lifecycle",
      "Parallel audio pipeline processing with chunk pre-buffering to prevent stutter",
      "VoIP session state manager with mid-call interruption handling and graceful reconnects",
      "Direct CRM database synchronization for automatic call summaries and sentiment scoring",
    ],
  },
  {
    number: "07",
    id: "hms",
    title: "Healthcare HMS",
    category: "health",
    desc: "A hospital management system for patients, billing, appointments, and reports.",
    tags: [
      { name: "Django", icon: SiDjango },
      { name: "DRF" },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Reporting" },
    ],
    graphicType: "hms",
    metrics: { stat: "100%", label: "Data Integrity & Isolation" },
    highlights: [
      "Strict role-based access control (RBAC) ensuring patient health records remain confidential",
      "Automated pharmacy stock deduction tied atomically to doctor prescription orders",
      "Asynchronous PDF medical report dispatching via email and automated notification channels",
      "Optimized query indexing delivering sub-80ms response times on multi-million row records",
    ],
  },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const filterTabs = [
    { id: "all", label: "All Projects", count: 7, icon: Layers },
    { id: "ai", label: "AI / GenAI", count: 3, icon: Zap },
    { id: "crm", label: "CRM & Automation", count: 1, icon: Box },
    { id: "edtech", label: "EdTech / LMS", count: 2, icon: GraduationCap },
    { id: "media", label: "Content & Media", count: 1, icon: Video },
    { id: "health", label: "Healthcare", count: 1, icon: Cross },
  ];

  const displayedProjects =
    selectedCategory === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => {
          if (selectedCategory === "ai") {
            return p.category === "ai" || p.id === "crm" || p.id === "content-video-ai";
          }
          return p.category === selectedCategory;
        });

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      <Nav />

      <main className="flex-1 pt-28 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* ─────────────────────────────────────────────────────────────
              HERO SECTION: PROJECTS & 3D ISOMETRIC CARDS
          ───────────────────────────────────────────────────────────── */}
          <section className="relative pt-4 md:pt-8">
            {/* Background lighting */}
            <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-blue-100/50 rounded-full blur-[110px] -z-10 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Heading & 4 Quick Stats */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>Projects</span>
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]"
                >
                  Real Products, <br />
                  <span className="text-blue-600">In Production.</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal"
                >
                  A collection of end-to-end systems I&apos;ve designed, built, deployed,
                  and continue to maintain in production.
                </motion.p>

                {/* 4 Stat Badges Row */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2 text-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
                      <Layers className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-sm font-extrabold block text-slate-900">7+</span>
                      <span className="text-[11px] text-slate-500 font-medium">Products</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                      <Box className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-sm font-extrabold block text-slate-900">5+</span>
                      <span className="text-[11px] text-slate-500 font-medium">Domains</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-sm font-extrabold block text-slate-900">End-to-End</span>
                      <span className="text-[11px] text-slate-500 font-medium">Ownership</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-sm font-extrabold block text-slate-900">Real Users</span>
                      <span className="text-[11px] text-slate-500 font-medium">In Production</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: 3D Frosted Isometric Code Layers Illustration */}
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
                    {/* Layer 1 (Bottom) */}
                    <div
                      className="absolute inset-0 rounded-3xl bg-blue-600/35 border border-blue-400/50 shadow-2xl"
                      style={{ transform: "translateZ(0px)" }}
                    />
                    {/* Layer 2 (Middle) */}
                    <div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-500/40 to-sky-300/30 backdrop-blur-md border border-white/60 shadow-2xl"
                      style={{ transform: "translateZ(40px)" }}
                    />
                    {/* Layer 3 (Top with Glowing Code Symbol) */}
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
              MAIN SECTION: FILTER SIDEBAR & PROJECTS FEED
          ───────────────────────────────────────────────────────────── */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">

            {/* LEFT SIDEBAR: FILTERS */}
            <div className="lg:col-span-3 space-y-2 sticky top-24">
              <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase block mb-3 pl-2">
                Filter Systems
              </span>

              <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
                {filterTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold tracking-wide transition-all whitespace-nowrap lg:whitespace-normal w-full text-left group ${
                        isActive
                          ? "bg-blue-100/80 text-blue-700 shadow-xs border border-blue-200/80 font-bold"
                          : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? "text-blue-700" : "text-slate-400 group-hover:text-slate-600"}`} />
                        <span>{tab.label}</span>
                      </div>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-medium ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: TIMELINE & PROJECT CARDS */}
            <div className="lg:col-span-9 relative">
              {/* Vertical Timeline Guide Line */}
              <div className="hidden sm:block absolute left-5 top-8 bottom-8 w-px bg-slate-200 z-0" />

              <div className="space-y-6 relative z-10">
                <AnimatePresence mode="popLayout">
                  {displayedProjects.map((project, idx) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                    >
                      <Link
                        href={`/projects/${project.id}`}
                        className="group flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
                      >
                      {/* Timeline Number Node */}
                      <div className="hidden sm:flex flex-col items-center justify-center flex-shrink-0 w-10">
                        <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-mono font-bold flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                          {project.number}
                        </div>
                      </div>

                      {/* Left: Custom Graphic Preview Mockup */}
                      <div className="w-full sm:w-60 lg:w-64 h-36 sm:h-38 rounded-2xl overflow-hidden flex-shrink-0 relative border border-slate-200/80 bg-slate-50 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-300">
                        {/* CRM Graphic */}
                        {project.graphicType === "crm" && (
                          <div className="w-full h-full bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-3 text-white flex flex-col justify-between">
                            <div className="flex items-center gap-1.5 pb-1 border-b border-slate-700 text-[9px] text-slate-400">
                              <span className="w-2 h-2 rounded-full bg-rose-500" />
                              <span className="w-2 h-2 rounded-full bg-amber-500" />
                              <span className="w-2 h-2 rounded-full bg-emerald-500" />
                              <span className="ml-1 font-mono text-slate-300">app.crm.ai</span>
                            </div>
                            <div className="space-y-1">
                              <div className="text-[10px] text-slate-400">Lead Intelligence</div>
                              <div className="h-1.5 w-3/4 bg-blue-500 rounded-full" />
                              <div className="h-1.5 w-1/2 bg-sky-400 rounded-full" />
                            </div>
                            <div className="flex justify-between items-center text-[9px] font-mono text-emerald-400 bg-slate-900/80 px-2 py-1 rounded">
                              <span>Autonomous Agent</span>
                              <span>92%</span>
                            </div>
                          </div>
                        )}

                        {/* LMS Graphic */}
                        {project.graphicType === "lms" && (
                          <div className="w-full h-full bg-slate-900 p-3 text-white flex flex-col justify-between">
                            <div className="flex items-center justify-between text-[9px] text-slate-400 border-b border-slate-800 pb-1">
                              <span>Live Session</span>
                              <span className="text-emerald-400">Active</span>
                            </div>
                            <div className="flex items-center justify-center my-auto">
                              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                              </div>
                            </div>
                            <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                              <span>WebRTC Channels</span>
                              <span>Sub-100ms</span>
                            </div>
                          </div>
                        )}

                        {/* Quiz Graphic */}
                        {project.graphicType === "quiz" && (
                          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 p-3 flex flex-col justify-between">
                            <div className="flex items-center justify-between text-[10px] font-bold text-slate-700">
                              <span>Leaderboard</span>
                              <Trophy className="w-4 h-4 text-amber-500" />
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between text-[10px] bg-white p-1 rounded border border-slate-200">
                                <span className="font-semibold text-slate-800">1. Contestant #14</span>
                                <span className="text-blue-600 font-bold">2,850 pt</span>
                              </div>
                              <div className="flex items-center justify-between text-[10px] bg-white/70 p-1 rounded border border-slate-100">
                                <span className="text-slate-600">2. Contestant #09</span>
                                <span className="text-slate-500">2,600 pt</span>
                              </div>
                            </div>
                            <div className="text-[9px] text-blue-600 font-mono">Sync &lt;20ms</div>
                          </div>
                        )}

                        {/* Resume Builder Graphic */}
                        {project.graphicType === "resume" && (
                          <div className="w-full h-full bg-white p-3 flex items-center justify-between gap-2 border border-slate-100">
                            <div className="space-y-1.5 flex-1">
                              <span className="text-[10px] font-bold text-slate-800 block">Resume Parser</span>
                              <div className="h-1.5 w-full bg-slate-200 rounded-full" />
                              <div className="h-1.5 w-4/5 bg-slate-100 rounded-full" />
                              <div className="h-1.5 w-2/3 bg-slate-200 rounded-full" />
                            </div>
                            <div className="w-14 h-14 rounded-full border-4 border-emerald-500 flex flex-col items-center justify-center text-center">
                              <span className="text-[8px] font-bold text-slate-400">ATS</span>
                              <span className="text-xs font-black text-emerald-600 leading-none">92%</span>
                            </div>
                          </div>
                        )}

                        {/* Content & Video AI Graphic */}
                        {project.graphicType === "video" && (
                          <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-slate-900 p-3 text-white flex flex-col justify-between">
                            <div className="flex items-center justify-between text-[9px] text-slate-400">
                              <span className="flex items-center gap-1 text-indigo-300">
                                <Sparkles className="w-3 h-3 text-indigo-400" /> Multi-Agent
                              </span>
                              <span className="font-mono text-emerald-400">GenAI</span>
                            </div>
                            <div className="space-y-1 my-auto">
                              <div className="h-1.5 w-full bg-indigo-500/60 rounded-full" />
                              <div className="h-1.5 w-3/4 bg-blue-400/50 rounded-full" />
                              <div className="h-1.5 w-5/6 bg-indigo-300/40 rounded-full" />
                            </div>
                            <div className="text-[9px] font-mono text-slate-400">Auto Scripts &amp; Media</div>
                          </div>
                        )}

                        {/* Voice AI Graphic */}
                        {project.graphicType === "voice" && (
                          <div className="w-full h-full bg-gradient-to-br from-sky-50 to-blue-100 p-3 flex flex-col items-center justify-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                              <Mic className="w-5 h-5" />
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="w-1 h-3 bg-blue-600 rounded-full animate-pulse" />
                              <span className="w-1 h-6 bg-blue-600 rounded-full animate-pulse" />
                              <span className="w-1 h-4 bg-blue-600 rounded-full animate-pulse" />
                              <span className="w-1 h-7 bg-blue-600 rounded-full animate-pulse" />
                              <span className="w-1 h-3 bg-blue-600 rounded-full animate-pulse" />
                            </div>
                            <span className="text-[9px] font-mono text-blue-700 font-bold">Latency &lt;500ms</span>
                          </div>
                        )}

                        {/* HMS Graphic */}
                        {project.graphicType === "hms" && (
                          <div className="w-full h-full bg-white p-3 flex flex-col justify-between border border-slate-100">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="flex items-center gap-1 font-bold text-slate-800">
                                <Cross className="w-3.5 h-3.5 text-blue-600 fill-blue-600" /> HMS Portal
                              </span>
                              <span className="text-[9px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-mono">OPD/IPD</span>
                            </div>
                            <div className="space-y-1">
                              <div className="flex justify-between text-[9px] text-slate-500">
                                <span>Patient Records</span>
                                <span className="font-bold text-slate-700">Encrypted</span>
                              </div>
                              <div className="h-1.5 w-full bg-blue-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-600 w-4/5" />
                              </div>
                            </div>
                            <div className="text-[9px] text-slate-400 font-mono">OWASP &amp; RBAC Compliant</div>
                          </div>
                        )}
                      </div>

                      {/* Right: Content & Tags */}
                      <div className="flex-1 min-w-0 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {project.title}
                          </h3>
                          <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors text-slate-400">
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {project.desc}
                        </p>

                        {/* Tech Tag Pills */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {project.tags.map((tag) => {
                            const TagIcon = tag.icon;
                            return (
                              <span
                                key={tag.name}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100/90 text-slate-700 text-[11px] font-mono font-medium border border-slate-200/70"
                              >
                                {TagIcon && <TagIcon className="w-3 h-3 text-slate-500" />}
                                <span>{tag.name}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              BOTTOM CTA: HAVE A SIMILAR IDEA? (LET'S BUILD)
          ───────────────────────────────────────────────────────────── */}
          <section>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-50/90 via-sky-50/60 to-blue-100/80 border border-blue-200/80 p-8 sm:p-12 shadow-sm"
            >
              {/* Subtle Glowing Wave Backdrop at Bottom Right */}
              <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-blue-400/25 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                    <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                    <span>Let&apos;s Build</span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    Have a similar idea?
                  </h3>
                  <p className="text-sm text-slate-600 max-w-xl">
                    I can help you design, build, and ship it to production.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-95 flex-shrink-0 group"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </Link>
              </div>
            </motion.div>
          </section>

        </div>
      </main>

      {/* Project Details Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div className="space-y-2 pr-8">
                  <span className="text-xs font-mono font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
                    System {activeModalProject.number}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {activeModalProject.title}
                  </h2>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                      Core Production Metric
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-blue-700 mt-0.5">
                      {activeModalProject.metrics.stat}
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 font-medium max-w-[200px] text-right">
                    {activeModalProject.metrics.label}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    System Overview
                  </h4>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeModalProject.desc}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Key Architectural Highlights
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                    {activeModalProject.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Tech Stack &amp; Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalProject.tags.map((tag) => (
                      <span
                        key={tag.name}
                        className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-medium text-slate-800"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-5 py-2.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold"
                  >
                    Close
                  </button>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
                  >
                    Discuss This System →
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
