"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Layers,
  Building2,
  Rocket,
  Users,
  Infinity as InfinityIcon,
  ArrowRight,
  Terminal,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";

export default function AboutPage() {
  const stats = [
    {
      value: "1.5 Years",
      label: "IT Experience",
      sublabel: "(Python / Backend / GenAI)",
    },
    {
      value: "2.5 Years",
      label: "Total Professional Experience",
      sublabel: "(1.5 IT + 1 Year Banking)",
    },
    {
      value: "5+",
      label: "Products",
      sublabel: "(Production / Live Beta)",
    },
    {
      value: "1 Person",
      label: "End-to-End Ownership",
      sublabel: "(Architecture, Code, Security, DevOps)",
    },
    {
      value: "Multiple Domains",
      icon: true,
      label: "Multiple Domains",
      sublabel: "CRM, EdTech / LMS, Content & Video AI, Voice AI, Healthcare, SaaS",
    },
  ];

  const whatIDoCards = [
    {
      title: "Design & Architect",
      desc: "Define problem, modules, and scalable architecture",
      icon: Layers,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Build & Secure",
      desc: "Develop, review, and secure end-to-end systems",
      icon: Code2,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      title: "Deploy & Operate",
      desc: "Dockerized, CI/CD, and production support",
      icon: Rocket,
      color: "text-sky-600",
      bg: "bg-sky-50",
    },
    {
      title: "Teach & Mentor",
      desc: "Teach Python, Django, and PostgreSQL to juniors",
      icon: Users,
      color: "text-blue-700",
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      {/* Navigation */}
      <Nav />

      <main className="flex-1 pt-28 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 md:space-y-28">

          {/* ─────────────────────────────────────────────────────────────
              SECTION 1: HERO (ABOUT ME)
          ───────────────────────────────────────────────────────────── */}
          <section className="relative pt-4 md:pt-8">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[110px] -z-10 pointer-events-none" />
            <div className="absolute top-40 left-10 w-[350px] h-[350px] bg-indigo-50/50 rounded-full blur-[100px] -z-10 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Heading, Subtitle & 3 Pill Badges */}
              <div className="lg:col-span-7 space-y-6">
                {/* Section Tag */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase"
                >
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>About Me</span>
                </motion.div>

                {/* Big Bold Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]"
                >
                  AI &amp; Backend <br className="hidden sm:inline" />
                  Systems Engineer
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal"
                >
                  I build complete, production-ready systems — from understanding
                  the problem to architecture, development, security, deployment,
                  and long-term support.
                </motion.p>

                {/* 3 Skill Feature Badges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  {/* Badge 1: Python Backend */}
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-sm transition-all duration-200">
                    <Code2 className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-bold text-slate-800">
                      Python Backend
                    </span>
                  </div>

                  {/* Badge 2: Generative AI / LLMs */}
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-sm transition-all duration-200">
                    <Cpu className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-800">
                      Generative AI / LLMs
                    </span>
                  </div>

                  {/* Badge 3: Production Systems */}
                  <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-sm transition-all duration-200">
                    <Layers className="w-4 h-4 text-sky-600" />
                    <span className="text-xs font-bold text-slate-800">
                      Production Systems
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Hero Portrait with Ribbon & Floating Terminal */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative w-full max-w-[420px] aspect-square flex items-center justify-center"
                >
                  {/* Swooping Ribbon SVG Background */}
                  <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
                    <svg
                      viewBox="0 0 500 500"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-[125%] h-[125%] -right-10 -top-8 absolute opacity-90"
                    >
                      <defs>
                        <linearGradient id="aboutRibbonGrad" x1="10%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="45%" stopColor="#2563eb" />
                          <stop offset="100%" stopColor="#1e3a8a" />
                        </linearGradient>
                        <filter id="aboutGlow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="24" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>

                      <circle cx="280" cy="240" r="180" fill="url(#aboutRibbonGrad)" opacity="0.12" filter="url(#aboutGlow)" />

                      {/* 3D Swooping Ribbon path */}
                      <path
                        d="M 440 260 C 470 120, 360 40, 260 50 C 190 56, 170 110, 180 150 C 190 190, 240 200, 310 180 C 400 150, 440 260, 390 350 C 350 420, 240 450, 150 410 C 100 390, 70 340, 60 280"
                        stroke="url(#aboutRibbonGrad)"
                        strokeWidth="48"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.85"
                      />
                      <path
                        d="M 430 250 C 455 135, 360 60, 265 65 C 205 70, 190 120, 200 150 C 215 190, 280 190, 345 170 C 410 150, 425 250, 385 330 C 350 390, 255 420, 175 390"
                        stroke="#ffffff"
                        strokeWidth="5"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.4"
                      />
                    </svg>
                  </div>

                  {/* Portrait Container */}
                  <div className="relative w-72 h-80 sm:w-80 sm:h-92 rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10 border border-white/60 bg-gradient-to-b from-blue-50/30 to-white/70 backdrop-blur-xs flex items-end justify-center">
                    <Image
                      src="/arun-profile.png"
                      alt="Arunkumar Sivakumar — AI & Backend Systems Engineer"
                      width={600}
                      height={600}
                      priority
                      className="object-cover object-top w-full h-full scale-[1.08] translate-y-3 drop-shadow-xl"
                    />
                  </div>

                  {/* Floating Terminal Code Card (Matches Mockup on the right) */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-2 sm:-right-6 top-16 sm:top-20 bg-slate-900/95 backdrop-blur-md text-slate-100 rounded-xl px-4 py-3 border border-slate-700/60 shadow-xl shadow-slate-900/20 z-20 font-mono text-[11px] sm:text-xs leading-relaxed"
                  >
                    <div className="flex items-center gap-1.5 text-blue-400 font-bold mb-1 border-b border-slate-800 pb-1">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>&gt;_</span>
                    </div>
                    <div className="space-y-0.5 text-slate-300">
                      <div className="text-emerald-400">&gt; design()</div>
                      <div className="text-sky-400">&gt; build()</div>
                      <div className="text-indigo-400">&gt; deploy()</div>
                      <div className="text-amber-400">&gt; maintain()</div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              SECTION 2: MY JOURNEY (Timeline & Story)
          ───────────────────────────────────────────────────────────── */}
          <section className="space-y-8 pt-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Heading & Story */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>My Journey</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  From Banking to <br className="hidden sm:inline" />
                  Building AI Systems
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  I started my career as a Relationship Manager at City Union Bank,
                  where I handled customers and accounts face to face every day. That
                  experience gave me real business and user understanding, which I
                  bring into every product decision today.
                </p>
              </div>

              {/* Right Column: Connected Timeline Cards */}
              <div className="lg:col-span-6 relative">
                {/* Vertical Connecting Line with Dot Nodes */}
                <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-blue-200 z-0" />

                <div className="space-y-6 relative z-10">
                  {/* Timeline Card 1: City Union Bank */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-4 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition-all duration-200"
                  >
                    {/* Pulsing Timeline Dot on Left */}
                    <div className="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100 flex-shrink-0 ml-1.5" />

                    {/* Icon */}
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>

                    {/* Role & Company */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                        Relationship Manager
                      </h4>
                      <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                        City Union Bank
                      </p>
                    </div>

                    {/* Duration Badge */}
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold flex-shrink-0">
                      1 Year
                    </span>
                  </motion.div>

                  {/* Timeline Card 2: Aryu Enterprises */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-4 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition-all duration-200"
                  >
                    {/* Pulsing Timeline Dot on Left */}
                    <div className="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100 flex-shrink-0 ml-1.5" />

                    {/* Icon */}
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                      <Code2 className="w-5 h-5" />
                    </div>

                    {/* Role & Company */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                        AI &amp; Backend Systems Engineer
                      </h4>
                      <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                        Aryu Enterprises Pvt Ltd
                      </p>
                    </div>

                    {/* Duration Badge */}
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold flex-shrink-0">
                      2025 – Present
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              SECTION 3: STATS BAR
          ───────────────────────────────────────────────────────────── */}
          <section>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
                {stats.map((item, index) => (
                  <div
                    key={item.label}
                    className={`flex flex-col justify-start ${
                      index !== 0 ? "lg:pl-6" : ""
                    } ${index > 0 ? "pt-4 sm:pt-0" : ""}`}
                  >
                    <div className="flex items-center gap-1.5">
                      {item.icon && (
                        <span className="text-blue-600 font-extrabold text-2xl">
                          <InfinityIcon className="w-6 h-6 text-blue-600 inline-block" />
                        </span>
                      )}
                      <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        {item.value}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-slate-800 mt-1">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium mt-0.5 leading-snug">
                      {item.sublabel}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              SECTION 4: MY WORKING PRINCIPLE (Isometric Graphic + Big Quote)
          ───────────────────────────────────────────────────────────── */}
          <section className="relative py-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: 3D Frosted Isometric Code Layers Graphic */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center"
                >
                  {/* Ambient Blue Radial Lighting */}
                  <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

                  {/* Isometric Transform Container */}
                  <div
                    className="relative w-48 h-48 sm:w-52 sm:h-52"
                    style={{
                      transform: "rotateX(58deg) rotateZ(-45deg)",
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Layer 1 (Bottom) */}
                    <div
                      className="absolute inset-0 rounded-3xl bg-blue-600/30 border border-blue-400/40 shadow-xl"
                      style={{
                        transform: "translateZ(0px)",
                      }}
                    />

                    {/* Layer 2 (Middle) */}
                    <div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-blue-500/40 to-sky-400/20 backdrop-blur-md border border-white/60 shadow-2xl"
                      style={{
                        transform: "translateZ(35px)",
                      }}
                    />

                    {/* Layer 3 (Top with Glowing Code Symbol) */}
                    <div
                      className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/90 via-blue-50/80 to-blue-200/60 backdrop-blur-lg border border-white shadow-2xl flex items-center justify-center"
                      style={{
                        transform: "translateZ(70px)",
                      }}
                    >
                      <div className="text-blue-600 font-mono font-extrabold text-2xl tracking-widest drop-shadow-md">
                        &lt; / &gt;
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Section Tag & Signature Statement */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>My Working Principle</span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.18]">
                  AI for speed, architecture, review, and production responsibility{" "}
                  <span className="text-blue-600">are mine.</span>
                </h3>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              SECTION 5: WHAT I DO (From Idea to Production - 4 Cards)
          ───────────────────────────────────────────────────────────── */}
          <section className="space-y-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                <span>What I Do</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                From Idea to Production
              </h2>
            </div>

            {/* 4 Sleek Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whatIDoCards.map((card, i) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="group bg-white rounded-3xl p-6 border border-slate-200/90 shadow-xs hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Icon */}
                      <div
                        className={`w-12 h-12 rounded-2xl ${card.bg} ${card.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1.5">
                        <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {card.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              SECTION 6: OPEN TO COLLABORATION (CTA Banner)
          ───────────────────────────────────────────────────────────── */}
          <section>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0b1329] via-[#0f172a] to-[#1e3a8a] text-white p-8 sm:p-12 shadow-xl shadow-slate-950/10 border border-slate-800"
            >
              {/* Subtle Glowing Wave Backdrop at Bottom Right */}
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Side */}
                <div className="lg:col-span-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                    <span className="text-xs font-mono font-semibold tracking-wider text-slate-300 uppercase">
                      Open to Collaboration
                    </span>
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                    Let&apos;s build something <br className="hidden sm:inline" />
                    impactful.
                  </h3>
                </div>

                {/* Right Side: Text & Button */}
                <div className="lg:col-span-6 space-y-5 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-6 lg:pt-0">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    If you&apos;re building AI-powered products, scalable platforms,
                    or want to collaborate on a challenging system — let&apos;s talk.
                  </p>
                  <div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-950 hover:bg-slate-100 font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-95 group"
                    >
                      <span>Contact Me</span>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-slate-950 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
