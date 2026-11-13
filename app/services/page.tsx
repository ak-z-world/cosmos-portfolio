"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  Code2,
  Server,
  Zap,
  Workflow,
  MessageSquare,
  Lightbulb,
  ShieldCheck,
  Search,
  PenTool,
  Rocket,
  Activity,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";

const services = [
  {
    icon: Bot,
    title: "Autonomous AI Systems",
    description:
      "Architecting deterministic multi-agent workflows capable of reasoning, planning, and executing complex business logic with minimal human intervention.",
    deliverables: [
      "Agentic Frameworks",
      "CrewAI & LangGraph",
      "State Machines",
      "Sovereign Workflows",
      "RAG Infrastructure",
      "Real-time Orchestration",
    ],
  },
  {
    icon: Cpu,
    title: "Custom LLM Architecture",
    description:
      "Embedding large language models deep into enterprise operations. Focusing on low-latency retrieval, contextual density, and semantic accuracy.",
    deliverables: [
      "Vector Search Pipelines",
      "Semantic Embeddings",
      "Context Injection",
      "Prompt Engineering",
      "API Bridging",
      "Model Fallbacks",
    ],
  },
  {
    icon: Code2,
    title: "High-Throughput Backends",
    description:
      "Engineering robust, scalable Python architectures. I build full-stack systems designed to handle intensive data loads and complex relational states.",
    deliverables: [
      "Django ORM",
      "FastAPI Runtimes",
      "Next.js Interfacing",
      "PostgreSQL",
      "Data Integrity",
      "Microservice Patterns",
    ],
  },
  {
    icon: Server,
    title: "Enterprise API Design",
    description:
      "Developing highly secure, production-grade RESTful APIs. Structuring stateless protocols designed for hyper-optimal sub-100ms response times.",
    deliverables: [
      "JWT & OAuth2",
      "RBAC Security",
      "Redis Caching",
      "Celery Workers",
      "Async Processing",
      "Rate Limiting",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between">
      <Nav />

      <main className="flex-1 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              Engineering Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Production Architecture & AI Solutions.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              I partner with founders and engineering leaders to design, build,
              and deploy high-throughput backends and autonomous AI systems.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="pt-2 space-y-2">
                      <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
                        Technical Deliverables
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {service.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-1.5 text-xs text-slate-700"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Box */}
          <div className="p-8 sm:p-10 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-slate-900/10">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold">
                Have an architecture challenge?
              </h3>
              <p className="text-sm text-slate-400">
                Let&apos;s discuss requirements, technical blueprints, and delivery timelines.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs tracking-wide shadow-md transition-all flex items-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
