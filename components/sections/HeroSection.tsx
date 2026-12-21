"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Terminal } from "lucide-react";

export default function HeroSection() {
  const stats = [
    { value: "1.7 Years", label: "IT Experience" },
    { value: "2.7 Years", label: "Total Experience" },
    { value: "3", label: "AI Products, End to End" },
    { value: "1 Person", label: "End-to-End Ownership" },
    { value: "Multiple Domains", label: "CRM • EdTech • AI • Healthcare" },
  ];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
      {/* Background radial soft blue lighting */}
      <div className="absolute top-10 right-10 w-[550px] h-[550px] bg-blue-100/60 rounded-full blur-[100px] -z-10 pointer-events-none" />
      <div className="absolute top-40 left-1/3 w-[450px] h-[450px] bg-indigo-50/50 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-700 text-xs font-semibold tracking-wide shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              <span>AI & Backend Systems Engineer</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]"
            >
              I build AI products <br className="hidden sm:inline" />
              that ship, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600">
                solo, end to end.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal"
            >
              Voice agents, multi-agent systems and RAG platforms, designed, built,
              deployed and maintained by one engineer. Three AI products built from
              architecture to production.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-medium text-sm shadow-md hover:shadow-lg hover:shadow-slate-950/10 transition-all active:scale-95 group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-medium text-sm shadow-xs hover:border-slate-300 transition-all active:scale-95"
              >
                <Mail className="w-4 h-4 text-slate-500" />
                <span>Contact Me</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Hero Visual with Swirl Ribbon & Code Badge */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[420px] aspect-square flex items-center justify-center"
            >
              {/* 3D Cyan/Blue Ribbon Graphic Background */}
              <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
                <svg
                  viewBox="0 0 500 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-[125%] h-[125%] -right-10 -top-8 absolute opacity-90"
                >
                  <defs>
                    <linearGradient id="ribbonGrad" x1="10%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="45%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#1e3a8a" />
                    </linearGradient>
                    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="25" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Soft background aura */}
                  <circle cx="280" cy="240" r="180" fill="url(#ribbonGrad)" opacity="0.12" filter="url(#softGlow)" />

                  {/* 3D Swooping Ribbon path wrapping around */}
                  <path
                    d="M 440 260 C 470 120, 360 40, 260 50 C 190 56, 170 110, 180 150 C 190 190, 240 200, 310 180 C 400 150, 440 260, 390 350 C 350 420, 240 450, 150 410 C 100 390, 70 340, 60 280"
                    stroke="url(#ribbonGrad)"
                    strokeWidth="48"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.85"
                  />
                  {/* Subtle inner highlight loop */}
                  <path
                    d="M 430 250 C 455 135, 360 60, 265 65 C 205 70, 190 120, 200 150 C 215 190, 280 190, 345 170 C 410 150, 425 250, 385 330 C 350 390, 255 420, 175 390"
                    stroke="#ffffff"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.45"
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

              {/* Floating Code Badge (Matches mockup: >_ > design() > build() > deploy() > maintain()) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -left-4 sm:-left-8 top-12 sm:top-16 bg-slate-900/95 backdrop-blur-md text-slate-100 rounded-xl px-4 py-3 border border-slate-700/60 shadow-xl shadow-slate-900/20 z-20 font-mono text-[11px] sm:text-xs leading-relaxed"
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

        {/* Stats Row Bar (Matches V2 Mockup) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-14 sm:mt-16 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col justify-center ${
                  index !== 0 ? "lg:pl-6" : ""
                } ${index > 0 && index % 2 === 0 ? "pt-4 sm:pt-0" : ""}`}
              >
                <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {item.value}
                </span>
                <span className="text-xs text-slate-500 font-medium mt-0.5">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
