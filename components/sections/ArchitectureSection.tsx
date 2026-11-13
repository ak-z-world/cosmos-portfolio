"use client";

import { motion } from "framer-motion";
import {
  Laptop,
  Server,
  Cpu,
  Database,
  ArrowRight,
  ShieldCheck,
  Container,
  GraduationCap,
  Sparkles,
} from "lucide-react";

export default function ArchitectureSection() {
  const pipelineSteps = [
    {
      title: "Client",
      subtitle: "(Web / Mobile)",
      icon: Laptop,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "API Layer",
      subtitle: "(Django / FastAPI)",
      icon: Server,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: "Services",
      subtitle: "(AI / RAG / Voice)",
      icon: Cpu,
      color: "text-sky-600",
      bg: "bg-sky-50",
    },
    {
      title: "Data Layer",
      subtitle: "(PostgreSQL / Redis)",
      icon: Database,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  const leadershipPrinciples = [
    {
      title: "Ownership",
      desc: "End-to-end product responsibility from idea to deployment",
      icon: Sparkles,
    },
    {
      title: "Security & Reliability",
      desc: "Auth, tenant isolation, production-ready OWASP standards",
      icon: ShieldCheck,
    },
    {
      title: "DevOps & Deployment",
      desc: "Dockerized, CI/CD pipelines, and scalable cloud deployments",
      icon: Container,
    },
    {
      title: "Mentoring",
      desc: "Teach Python, Django, and PostgreSQL to juniors & peers",
      icon: GraduationCap,
    },
  ];

  return (
    <section id="architecture" className="py-20 bg-slate-50/70 border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-1 text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-bold tracking-widest text-blue-600 uppercase">
            Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How I Build Production Systems
          </h2>
          <p className="text-sm text-slate-600">
            A modular, secure, and scalable architecture used across my products.
          </p>
        </div>

        {/* 4-Step Architecture Flow Diagram */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            {pipelineSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative flex items-center w-full">
                  <div className="w-full flex flex-col items-center text-center p-5 rounded-2xl bg-slate-50 border border-slate-200/70 hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200 group">
                    <div
                      className={`w-12 h-12 rounded-xl ${step.bg} ${step.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      {step.subtitle}
                    </p>
                  </div>

                  {/* Flow Arrow (Desktop only) */}
                  {index < pipelineSteps.length - 1 && (
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-slate-200 items-center justify-center shadow-xs">
                      <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Leadership & Impact Sub-Header & 4 Grid Cards */}
        <div className="space-y-4 pt-4">
          <div className="text-left">
            <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Leadership & Impact
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {leadershipPrinciples.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
