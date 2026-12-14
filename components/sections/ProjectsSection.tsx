"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Zap,
  FileText,
  Video,
  Mic,
  Cross,
  PlusCircle,
  BarChart3,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function ProjectsSection() {
  const secondaryProjects = [
    {
      id: "lms",
      title: "LMS Platform",
      desc: "Live classrooms, code practice & quizzes",
      icon: GraduationCap,
      tag: "EdTech",
    },
    {
      id: "quiz",
      title: "Live Quiz SaaS",
      desc: "Real-time quiz with leaderboards",
      icon: Zap,
      tag: "WebSockets",
    },
    {
      id: "resume",
      title: "AI Resume Builder",
      desc: "Resume parsing, ATS & PDF generation",
      icon: FileText,
      tag: "LLMs / RAG",
    },
    {
      id: "content-video-ai",
      title: "Multi-Agent Content Platform",
      desc: "Research, Creator & Publisher agents with a quality gate",
      icon: Video,
      tag: "GenAI",
    },
    {
      id: "voice",
      title: "Voice AI Agent Platform",
      desc: "Real-time voice agents, ~900 ms per turn",
      icon: Mic,
      tag: "VoIP / STT-TTS",
    },
    {
      id: "hms",
      title: "Clinic Management System",
      desc: "Patient records, prescriptions & billing",
      icon: Cross,
      tag: "Healthcare",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              Portfolio
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Products I&apos;ve Built & Managed
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Large Featured Card */}
          <div className="lg:col-span-7 flex flex-col">
            <Link
              href="/projects/crm"
              className="group relative flex flex-col justify-between h-full bg-gradient-to-br from-[#0b1329] via-[#0f172a] to-[#1e293b] rounded-3xl p-6 sm:p-8 text-white overflow-hidden shadow-xl shadow-slate-900/10 border border-slate-800 hover:border-blue-500/50 transition-all duration-300"
            >
              {/* Top: Badges & Header */}
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold tracking-wide">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    Featured
                  </span>

                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-blue-600 group-hover:scale-105 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white group-hover:text-blue-200 transition-colors">
                    AI Lead Management CRM
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-lg">
                    A multi-tenant CRM with 16 specialised AI agents for lead
                    scoring, follow-ups, customer conversations and reporting,
                    with safety checks before anything is sent.
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Django", "PostgreSQL", "Redis", "RAG", "Multi-Agent"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white/10 text-slate-200 text-xs font-mono font-medium border border-white/5"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* CRM Dashboard Mockup Illustration */}
              <div className="mt-8 pt-4 relative">
                <div className="w-full bg-slate-900/90 rounded-2xl border border-slate-700/80 p-4 shadow-2xl backdrop-blur-md">
                  {/* Mock Window Controls */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-[10px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      <span className="ml-2 font-mono text-slate-300">
                        app.agentic-crm.internal
                      </span>
                    </div>
                    <span className="text-blue-400 font-mono">Agent Status: Active</span>
                  </div>

                  {/* Mock Dashboard Content */}
                  <div className="grid grid-cols-3 gap-3 pt-3">
                    <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700/50">
                      <div className="text-[10px] text-slate-400">Total Leads</div>
                      <div className="text-lg font-bold text-white mt-0.5">24,580</div>
                      <div className="text-[9px] text-emerald-400 flex items-center gap-1 mt-1">
                        <span>↑ 18.2%</span> AI Qual.
                      </div>
                    </div>
                    <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700/50">
                      <div className="text-[10px] text-slate-400">Autonomous Follow-ups</div>
                      <div className="text-lg font-bold text-white mt-0.5">92.4%</div>
                      <div className="text-[9px] text-blue-400 mt-1">Zero latency</div>
                    </div>
                    <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700/50">
                      <div className="text-[10px] text-slate-400">Active Tenants</div>
                      <div className="text-lg font-bold text-white mt-0.5">14</div>
                      <div className="text-[9px] text-indigo-400 mt-1">Isolated DBs</div>
                    </div>
                  </div>

                  {/* Simulated Activity Stream */}
                  <div className="mt-3 p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-300 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span>Agent CRM: Auto-drafted personalized response</span>
                    </div>
                    <span className="text-slate-500 text-[10px]">12ms ago</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* RIGHT: 6 Interactive Project Rows */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {secondaryProjects.map((proj) => {
              const Icon = proj.icon;
              return (
                <Link
                  key={proj.id}
                  href={`/projects/${proj.id}`}
                  className="group flex items-center justify-between p-4 sm:p-4.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-400 hover:shadow-md hover:shadow-blue-500/5 transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                        {proj.title}
                      </h4>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {proj.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-3 flex-shrink-0">
                    <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200/60">
                      {proj.tag}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
