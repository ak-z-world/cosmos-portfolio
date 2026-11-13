"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiReact,
  SiNextdotjs,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiOpenai,
} from "react-icons/si";

export default function AboutSection() {
  const techStack = [
    { name: "Python", icon: SiPython, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "Django", icon: SiDjango, color: "text-emerald-700", bg: "bg-emerald-50" },
    { name: "FastAPI", icon: SiFastapi, color: "text-teal-500", bg: "bg-teal-50" },
    { name: "React", icon: SiReact, color: "text-sky-500", bg: "bg-sky-50" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-slate-900", bg: "bg-slate-100" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Redis", icon: SiRedis, color: "text-red-500", bg: "bg-red-50" },
    { name: "Docker", icon: SiDocker, color: "text-blue-500", bg: "bg-blue-50" },
    { name: "OpenAI / LLMs", icon: SiOpenai, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <section id="about" className="py-16 md:py-20 bg-slate-50/50 border-t border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* --- ABOUT PREVIEW --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Section Header & Title with Arrow */}
          <div className="lg:col-span-4 space-y-2">
            <span className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
              About
            </span>
            <Link
              href="/about"
              className="group flex items-start gap-1.5 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight hover:text-blue-600 transition-colors"
            >
              <span>From Banking to Building AI Systems</span>
              <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1" />
            </Link>
          </div>

          {/* Middle: Arun's Journey Narrative */}
          <div className="lg:col-span-4 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <p>
              I started my career as a{" "}
              <strong className="text-slate-900 font-semibold">
                Relationship Manager at City Union Bank
              </strong>
              , which gave me real-world business and customer understanding.
            </p>
            <p>
              In IT, I&apos;ve never worked under a senior Python developer. I take{" "}
              <strong className="text-slate-900 font-semibold">
                complete ownership
              </strong>{" "}
              — from understanding the problem to architecture, development,
              security, deployment, and production support — across multiple products.
            </p>
            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
              >
                <span>Read my full engineering story</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Signature Quote Card */}
          <div className="lg:col-span-4">
            <div className="relative bg-white rounded-2xl p-6 border border-blue-100 shadow-sm shadow-blue-500/5 overflow-hidden">
              <Quote className="w-10 h-10 text-blue-500/20 absolute -top-1 -right-1 pointer-events-none" />
              <div className="text-3xl font-serif text-blue-600 mb-2 leading-none">“</div>
              <p className="text-slate-800 font-medium italic text-base leading-snug">
                AI for speed, architecture, review, and production responsibility are
                mine.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>— Arunkumar Sivakumar</span>
                <span className="text-blue-600 font-semibold">Lead Systems Owner</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- TECH STACK SECTION --- */}
        <div className="pt-6">
          <div className="mb-6 space-y-1">
            <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Tech Stack
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Tools I Build With
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-sm transition-all duration-200 group cursor-default"
                >
                  <div className={`p-1.5 rounded-lg ${tech.bg}`}>
                    <Icon className={`w-5 h-5 ${tech.color}`} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
