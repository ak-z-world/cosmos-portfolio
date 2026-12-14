"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Code2,
  Calendar,
  Layers,
  Users,
  Shield,
  Zap,
  BarChart,
  Mail,
  FileText,
  PieChart,
  Bot,
  Monitor,
  Sparkles,
  Database,
  TrendingUp,
  Clock,
  CheckCircle2,
  Grid,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Mic,
  Cross,
  Video,
} from "lucide-react";
import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiReact,
  SiNextdotjs,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiHuggingface,
  SiGoogle,
  SiTailwindcss,
} from "react-icons/si";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import { ProjectDetail } from "@/lib/projects";

// Map string icon names to Lucide / React Icons
function renderDynamicIcon(name: string, className = "w-5 h-5") {
  switch (name) {
    case "Bot":
      return <Bot className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "BarChart":
      return <BarChart className={className} />;
    case "Mail":
      return <Mail className={className} />;
    case "FileText":
      return <FileText className={className} />;
    case "PieChart":
      return <PieChart className={className} />;
    case "Shield":
      return <Shield className={className} />;
    case "Trophy":
      return <Trophy className={className} />;
    case "Users":
      return <Users className={className} />;
    case "Monitor":
      return <Monitor className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Database":
      return <Database className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "Clock":
      return <Clock className={className} />;
    case "CheckCircle2":
      return <CheckCircle2 className={className} />;
    case "Mic":
      return <Mic className={className} />;
    case "Cross":
      return <Cross className={className} />;
    case "Video":
      return <Video className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

function renderTechIcon(iconKey: string, className = "w-6 h-6") {
  switch (iconKey) {
    case "python":
      return <SiPython className={`${className} text-blue-500`} />;
    case "django":
      return <SiDjango className={`${className} text-emerald-700`} />;
    case "drf":
      return <span className="font-extrabold text-xs text-red-600 font-mono tracking-tight">DRF</span>;
    case "fastapi":
      return <SiFastapi className={`${className} text-teal-500`} />;
    case "react":
      return <SiReact className={`${className} text-sky-500`} />;
    case "nextjs":
      return <SiNextdotjs className={`${className} text-slate-900`} />;
    case "postgresql":
      return <SiPostgresql className={`${className} text-blue-600`} />;
    case "redis":
      return <SiRedis className={`${className} text-red-500`} />;
    case "docker":
      return <SiDocker className={`${className} text-blue-500`} />;
    case "ollama":
      return <SiHuggingface className={`${className} text-amber-500`} />;
    case "groq":
      return <span className="font-extrabold text-xs text-orange-600 font-mono">GROQ</span>;
    case "gemini":
      return <SiGoogle className={`${className} text-red-500`} />;
    case "tailwind":
      return <SiTailwindcss className={`${className} text-cyan-500`} />;
    default:
      return <Code2 className={`${className} text-blue-600`} />;
  }
}

export default function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: {
  project: ProjectDetail;
  prevProject: ProjectDetail;
  nextProject: ProjectDetail;
}) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const sections = [
    { label: "Overview", id: "overview" },
    { label: "Features", id: "features" },
    { label: "Architecture", id: "architecture" },
    { label: "Tech Stack", id: "tech-stack" },
    { label: "Results", id: "results" },
    { label: "Gallery", id: "gallery" },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      <Nav />

      <main className="flex-1 pt-28 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* Top Breadcrumb: Back to Projects */}
          <div className="pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Projects</span>
            </Link>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              01 — DYNAMIC HERO
          ───────────────────────────────────────────────────────────── */}
          <section className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-5">
                {/* Category Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  <span>{project.category}</span>
                </div>

                {/* Project Title with Gradient Highlight */}
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                  {project.title.split(project.highlightWord)[0]}
                  <span className="text-blue-600">{project.highlightWord}</span>
                  {project.title.split(project.highlightWord)[1]}
                </h1>

                {/* Tagline */}
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
                  {project.tagline}
                </h2>

                {/* Hero Description */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl">
                  {project.heroDescription}
                </p>

                {/* Feature Pills / Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {project.badges.map((badge, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-medium shadow-xs"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-95 group"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-xs sm:text-sm shadow-xs transition-all active:scale-95"
                  >
                    <Code2 className="w-4 h-4 text-slate-600" />
                    <span>View Code</span>
                  </a>
                </div>
              </div>

              {/* Right Column: High-Fidelity Laptop Device Mockup */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="w-full max-w-[540px] relative"
                >
                  {/* Ambient Glow */}
                  <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-3xl -z-10" />

                  {/* Laptop Body Outer */}
                  <div className="relative rounded-2xl bg-slate-900 p-2.5 sm:p-3 shadow-2xl border border-slate-700/80">
                    {/* Screen Bezel */}
                    <div className="relative rounded-xl bg-slate-950 overflow-hidden border border-slate-800 aspect-[16/10]">
                      {/* Top Camera Notch */}
                      <div className="absolute top-1 inset-x-0 flex justify-center z-20">
                        <span className="w-2 h-2 rounded-full bg-slate-800 border border-slate-700" />
                      </div>

                      {/* Mock Screen Content (Matches Design Mockup) */}
                      <div className="w-full h-full bg-[#f8fafc] text-slate-900 p-3 sm:p-4 flex flex-col justify-between text-xs select-none">
                        {/* Top Bar of Screen */}
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900 text-xs">
                              {project.title}
                            </span>
                            <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded font-mono">
                              Dashboard
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] text-slate-500 font-mono">Live</span>
                          </div>
                        </div>

                        {/* Middle Stat Cards */}
                        <div className="grid grid-cols-3 gap-2 my-auto">
                          <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-xs">
                            <span className="text-[9px] text-slate-400 block">Total Volume</span>
                            <span className="text-sm font-extrabold text-slate-900">1,248</span>
                            <span className="text-[8px] text-emerald-600 block mt-0.5">↑ 12%</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-xs">
                            <span className="text-[9px] text-slate-400 block">Active Deals</span>
                            <span className="text-sm font-extrabold text-slate-900">320</span>
                            <span className="text-[8px] text-emerald-600 block mt-0.5">↑ 18%</span>
                          </div>
                          <div className="bg-white p-2 rounded-lg border border-slate-200 shadow-xs">
                            <span className="text-[9px] text-slate-400 block">Reply Safety</span>
                            <span className="text-sm font-extrabold text-blue-600">Grounded</span>
                            <span className="text-[8px] text-blue-600 block mt-0.5">Checked</span>
                          </div>
                        </div>

                        {/* Bottom Wave Graphic / Progress */}
                        <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-xs flex items-center justify-between">
                          <div className="space-y-0.5">
                            <span className="text-[9px] text-slate-400 font-semibold block">
                              Agent Coordination Pipeline
                            </span>
                            <div className="h-1.5 w-32 bg-blue-100 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-600 w-4/5 rounded-full" />
                            </div>
                          </div>
                          <span className="text-[9px] font-mono text-emerald-600 font-bold">
                            4 Active Runtimes
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Laptop Bottom Base Lip */}
                    <div className="w-16 h-1 bg-slate-700 rounded-full mx-auto mt-2" />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              02 — STICKY SECTION NAVIGATION
          ───────────────────────────────────────────────────────────── */}
          <div className="sticky top-20 z-30 flex justify-center py-2 pointer-events-none">
            <nav className="pointer-events-auto bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 shadow-sm flex items-center gap-1 sm:gap-2">
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => scrollToSection(sec.id)}
                  className="px-3 py-1 rounded-full text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                >
                  {sec.label}
                </button>
              ))}
            </nav>
          </div>


          {/* ─────────────────────────────────────────────────────────────
              03 — PROJECT OVERVIEW
          ───────────────────────────────────────────────────────────── */}
          <section id="overview" className="scroll-mt-32 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Narrative */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>Overview</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  About the Project
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {project.overview.about}
                </p>

                <div className="pt-2 space-y-3">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1">
                    <span className="text-xs font-bold text-slate-900 block">
                      The Problem Solved
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {project.overview.problem}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 shadow-xs space-y-1">
                    <span className="text-xs font-bold text-blue-900 block">
                      The Technical Solution
                    </span>
                    <p className="text-xs sm:text-sm text-blue-800 leading-relaxed">
                      {project.overview.solution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: 3 Metadata Cards */}
              <div className="lg:col-span-5 space-y-3">
                {/* My Role */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                      My Role
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                      {project.overview.role}
                    </h4>
                  </div>
                </div>

                {/* Timeline */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                      Timeline
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                      {project.overview.timeline}
                    </h4>
                  </div>
                </div>

                {/* Domain */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                      Domain
                    </span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mt-0.5">
                      {project.overview.domain}
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              04 — KEY FEATURES (8-Card Grid)
          ───────────────────────────────────────────────────────────── */}
          <section id="features" className="scroll-mt-32 space-y-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                <span>Key Features</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Engineered Capabilities
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.keyFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      {renderDynamicIcon(feat.icon, "w-5 h-5")}
                    </div>
                    <h4 className="text-base font-bold text-slate-900">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              05 — ARCHITECTURE & TECH STACK
          ───────────────────────────────────────────────────────────── */}
          <section id="architecture" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Architecture Flow */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                <span>Architecture</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                System Topology
              </h3>

              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-5">
                {/* External Integrations Box */}
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/70 text-center">
                  <span className="text-xs font-bold text-blue-800">
                    {project.architecture.externalIntegrations}
                  </span>
                </div>

                {/* 4 Pipeline Flow Nodes */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {project.architecture.steps.map((st, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center flex flex-col items-center justify-center"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white text-blue-600 flex items-center justify-center mb-1.5 shadow-xs">
                        {renderDynamicIcon(st.icon, "w-4 h-4")}
                      </div>
                      <span className="text-[11px] font-bold text-slate-900 block leading-tight">
                        {st.title}
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono mt-0.5">
                        {st.subtitle}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Tech Stack Grid */}
            <div id="tech-stack" className="lg:col-span-6 space-y-4 scroll-mt-32">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                <span>Tech Stack</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Tools &amp; Frameworks
              </h3>

              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {project.techStack.map((tech, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/80 hover:border-blue-300 transition-all flex flex-col items-center justify-center text-center group"
                    >
                      <div className="mb-2 group-hover:scale-110 transition-transform">
                        {renderTechIcon(tech.iconKey, "w-6 h-6")}
                      </div>
                      <span className="text-xs font-bold text-slate-900 block">
                        {tech.name}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono truncate max-w-full">
                        {tech.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              06 — CHALLENGES & RESULTS
          ───────────────────────────────────────────────────────────── */}
          <section id="results" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Challenges & Solutions */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                <span>Challenges &amp; Solutions</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Engineering Hurdles
              </h3>

              <div className="space-y-3">
                {project.challenges.map((c, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-1.5"
                  >
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-600" />
                      <span>{c.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-4">
                      {c.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Results & Impact */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                <span>Results &amp; Impact</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Verified Production Metrics
              </h3>

              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.results.map((res, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex flex-col justify-center items-center text-center"
                    >
                      <span className="text-2xl sm:text-3xl font-extrabold text-blue-700 tracking-tight">
                        {res.metric}
                      </span>
                      <span className="text-xs text-slate-600 font-medium mt-1">
                        {res.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              07 — PRODUCT GALLERY / SCREENSHOTS
          ───────────────────────────────────────────────────────────── */}
          <section id="gallery" className="scroll-mt-32 space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>Product Screenshots</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Interface &amp; System Previews
                </h3>
              </div>

              {/* Arrow controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setActiveGalleryIndex((prev) =>
                      prev === 0 ? project.gallery.length - 1 : prev - 1
                    )
                  }
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveGalleryIndex((prev) =>
                      (prev + 1) % project.gallery.length
                    )
                  }
                  className="p-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3 Screenshot Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.gallery.map((item, idx) => (
                <div
                  key={idx}
                  className={`bg-white rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                    idx === activeGalleryIndex
                      ? "border-blue-400 shadow-md ring-2 ring-blue-100"
                      : "border-slate-200/90 shadow-xs opacity-90"
                  }`}
                >
                  {/* Mock Preview Frame */}
                  <div className="w-full aspect-[16/10] rounded-2xl bg-slate-900 p-3 text-white flex flex-col justify-between mb-4 shadow-inner">
                    <div className="flex items-center justify-between pb-1 border-b border-slate-800 text-[10px] text-slate-400 font-mono">
                      <span>{item.title}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <div className="space-y-1.5 my-auto">
                      <div className="h-2 w-full bg-slate-800 rounded-full" />
                      <div className="h-2 w-3/4 bg-blue-500/70 rounded-full" />
                      <div className="h-2 w-1/2 bg-sky-400/60 rounded-full" />
                    </div>
                    <div className="text-[9px] text-slate-400 font-mono flex justify-between">
                      <span>Production Verified</span>
                      <span>100% Code Integrity</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              08 — PROJECT NAVIGATION (Prev / All / Next)
          ───────────────────────────────────────────────────────────── */}
          <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-xs">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Previous Project */}
              <Link
                href={`/projects/${prevProject.slug}`}
                className="flex items-center gap-3 text-left group w-full sm:w-auto"
              >
                <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors text-slate-600 flex-shrink-0">
                  <ArrowLeft className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] text-slate-400 font-semibold block">
                    Previous Project
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {prevProject.title}
                  </span>
                </div>
              </Link>

              {/* Center: All Projects Grid Icon */}
              <Link
                href="/projects"
                className="p-3 rounded-2xl bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 transition-colors shadow-xs"
                title="View All Projects"
              >
                <Grid className="w-5 h-5" />
              </Link>

              {/* Next Project */}
              <Link
                href={`/projects/${nextProject.slug}`}
                className="flex items-center justify-end gap-3 text-right group w-full sm:w-auto"
              >
                <div>
                  <span className="text-[11px] text-slate-400 font-semibold block">
                    Next Project
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {nextProject.title}
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors text-slate-600 flex-shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
