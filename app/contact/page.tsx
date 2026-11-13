"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  Link as LinkIcon,
  Copy,
  Check,
  Send,
  ExternalLink,
  Zap,
  Code2,
  Layers,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "",
    message: "",
  });

  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.interest) {
      setStatus("error");
      setStatusMessage("Please select a project/interest option.");
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setStatusMessage(data.message || "Message delivered successfully via SMTP!");
        setFormData({ name: "", email: "", interest: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Failed to send message. Please try again.");
      }
    } catch (err: any) {
      setStatus("error");
      setStatusMessage("Network error. Please try again or email sivaarun10@gmail.com directly.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      <Nav />

      <main className="flex-1 pt-28 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

          {/* ─────────────────────────────────────────────────────────────
              HERO: HAVE A PROJECT IN MIND? & 3D FLOATING ENVELOPE
          ───────────────────────────────────────────────────────────── */}
          <section className="relative pt-4 md:pt-8">
            <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-blue-100/50 rounded-full blur-[110px] -z-10 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Heading & Subtitle */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-800 uppercase">
                  <span className="w-4 h-0.5 bg-blue-600 rounded-full inline-block" />
                  <span>Let&apos;s Connect</span>
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]"
                >
                  Have a <span className="text-blue-600">Project</span> in Mind?
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal"
                >
                  Let&apos;s discuss your idea, explore the technical approach, and build
                  something impactful together.
                </motion.p>
              </div>

              {/* Right Column: 3D Floating Mail Envelope Illustration */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
                >
                  <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

                  {/* Circular Orbit Ring */}
                  <div className="absolute w-56 h-56 sm:w-68 sm:h-68 rounded-full border border-blue-200/80 -rotate-12 pointer-events-none flex items-center justify-end pr-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shadow-[0_0_8px_#2563eb]" />
                  </div>

                  {/* 3D Envelope Container */}
                  <div className="relative w-48 h-40 sm:w-56 sm:h-48 rounded-3xl bg-gradient-to-br from-blue-100/90 via-white to-blue-50/80 border border-blue-200/90 shadow-2xl flex items-center justify-center overflow-hidden">
                    {/* Flap & Letter with @ symbol */}
                    <div className="relative w-36 h-28 sm:w-44 sm:h-36 bg-gradient-to-tr from-white via-blue-50 to-blue-100 rounded-2xl shadow-lg border border-blue-200/60 flex items-center justify-center">
                      <span className="text-4xl sm:text-5xl font-extrabold text-blue-600 font-mono select-none drop-shadow-sm">
                        @
                      </span>
                    </div>

                    {/* Translucent Front Pocket */}
                    <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-blue-600/20 to-transparent backdrop-blur-xs border-t border-white/60 pointer-events-none" />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              MAIN SECTION: TWO-COLUMN CONTACT BOX (CARD + FORM)
          ───────────────────────────────────────────────────────────── */}
          <section className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

              {/* LEFT COLUMN: GET IN TOUCH CARD */}
              <div className="lg:col-span-5 rounded-3xl bg-gradient-to-b from-blue-50/90 via-sky-50/60 to-blue-100/80 border border-blue-200/80 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-xs">
                {/* Top: Pill & Title */}
                <div className="space-y-4 relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-blue-200 text-blue-700 text-xs font-semibold shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                    <span>Get in touch</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Let&apos;s Build <br />
                    Together
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    Whether it&apos;s an AI product, a custom platform, or a technical
                    collaboration — I&apos;d be happy to talk.
                  </p>
                </div>

                {/* Middle: 3 Direct Contact Rows */}
                <div className="space-y-3.5 my-8 relative z-10">
                  {/* Email */}
                  <div className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-white/85 border border-blue-100/90 shadow-xs hover:border-blue-300 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] text-slate-400 font-semibold block leading-tight">
                          Email
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-slate-800 truncate block">
                          sivaarun10@gmail.com
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard("sivaarun10@gmail.com", "email")}
                      title="Copy email"
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {copiedField === "email" ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-white/85 border border-blue-100/90 shadow-xs hover:border-blue-300 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] text-slate-400 font-semibold block leading-tight">
                          Phone
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-slate-800 truncate block">
                          +91 96773 77316
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard("+919677377316", "phone")}
                      title="Copy phone number"
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {copiedField === "phone" ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Portfolio */}
                  <div className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-white/85 border border-blue-100/90 shadow-xs hover:border-blue-300 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                        <LinkIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] text-slate-400 font-semibold block leading-tight">
                          Portfolio
                        </span>
                        <span className="text-xs sm:text-sm font-bold text-slate-800 truncate block">
                          https://akzworld.vercel.app
                        </span>
                      </div>
                    </div>
                    <a
                      href="https://akzworld.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open portfolio"
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Bottom: Snowy Mountain Peak Graphic & Dot Matrix */}
                <div className="relative pt-6 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 overflow-hidden">
                  <svg
                    viewBox="0 0 400 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto opacity-90"
                  >
                    <path
                      d="M0 120 L80 60 L140 90 L220 30 L290 80 L350 40 L400 120 Z"
                      fill="#ffffff"
                      opacity="0.9"
                    />
                    <path
                      d="M50 120 L120 70 L180 100 L250 50 L320 85 L400 120 Z"
                      fill="#dbeafe"
                      opacity="0.8"
                    />
                    <path
                      d="M220 30 L200 60 L240 60 Z"
                      fill="#93c5fd"
                      opacity="0.6"
                    />
                    <path
                      d="M350 40 L335 65 L365 65 Z"
                      fill="#93c5fd"
                      opacity="0.6"
                    />
                  </svg>
                </div>
              </div>


              {/* RIGHT COLUMN: SEND A MESSAGE FORM */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-blue-600 font-bold text-xl sm:text-2xl">
                    <Send className="w-5 h-5 -rotate-12 text-blue-600" />
                    <h3 className="text-slate-900 font-extrabold tracking-tight">
                      Send a Message
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 font-normal">
                    Tell me about your project, requirement, or idea.
                  </p>
                </div>

                {/* Status Notice Alert */}
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center gap-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                      <span>{statusMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Project / Interest Select */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Project / Interest <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    >
                      <option value="" disabled>
                        Select an option
                      </option>
                      <option value="AI & LLM System">AI &amp; LLM System</option>
                      <option value="Backend Architecture / API">Backend Architecture / API</option>
                      <option value="Full-Stack SaaS Product">Full-Stack SaaS Product</option>
                      <option value="Real-Time / Voice AI">Real-Time / Voice AI</option>
                      <option value="Full-Time Engineering Role">Full-Time Engineering Role</option>
                      <option value="Consulting / Technical Advisory">Consulting / Technical Advisory</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-700">
                        Message <span className="text-rose-500">*</span>
                      </label>
                      <span className="text-[11px] font-mono text-slate-400">
                        {formData.message.length} / 500
                      </span>
                    </div>
                    <textarea
                      required
                      rows={5}
                      maxLength={500}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share your idea, requirement, or anything you'd like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400 resize-none"
                    />
                  </div>

                  {/* Send Message Button */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`w-full py-4 px-6 rounded-full font-semibold text-sm tracking-wide text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
                      status === "loading"
                        ? "bg-slate-700 opacity-75 cursor-not-allowed"
                        : "bg-slate-950 hover:bg-slate-800 shadow-slate-950/10 active:scale-98"
                    }`}
                  >
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Transmitting via Gmail SMTP...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </>
                    )}
                  </button>
                </form>
              </div>

            </div>
          </section>


          {/* ─────────────────────────────────────────────────────────────
              BOTTOM 4 VALUE BADGES
          ───────────────────────────────────────────────────────────── */}
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-slate-100">
              {/* Badge 1: Quick Response */}
              <div className="flex flex-col gap-1.5 pt-4 sm:pt-0">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                  <Zap className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Quick Response</h4>
                <p className="text-xs text-slate-500">Usually within 24 hours</p>
              </div>

              {/* Badge 2: Technical Discussion */}
              <div className="flex flex-col gap-1.5 pt-4 sm:pt-0 lg:pl-6">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-1">
                  <Code2 className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Technical Discussion</h4>
                <p className="text-xs text-slate-500">Architecture, stack &amp; approach</p>
              </div>

              {/* Badge 3: Collaboration Friendly */}
              <div className="flex flex-col gap-1.5 pt-4 sm:pt-0 lg:pl-6">
                <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-1">
                  <Layers className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Collaboration Friendly</h4>
                <p className="text-xs text-slate-500">Projects, products &amp; long-term</p>
              </div>

              {/* Badge 4: Confidential & Secure */}
              <div className="flex flex-col gap-1.5 pt-4 sm:pt-0 lg:pl-6">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Confidential &amp; Secure</h4>
                <p className="text-xs text-slate-500">Your information stays private</p>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
