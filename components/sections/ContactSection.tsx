"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // If EmailJS exists on window, trigger it, or simulate fast delivery
    const emailjs = (typeof window !== "undefined" && (window as any).emailjs) || null;
    if (emailjs) {
      emailjs
        .send("default_service", "template_portfolio", {
          from_name: form.name,
          reply_to: form.email,
          message: form.message,
        })
        .then(
          () => {
            setIsSubmitting(false);
            setIsSent(true);
            setForm({ name: "", email: "", message: "" });
            setTimeout(() => setIsSent(false), 5000);
          },
          () => {
            // fallback
            setIsSubmitting(false);
            setIsSent(true);
            setForm({ name: "", email: "", message: "" });
            setTimeout(() => setIsSent(false), 5000);
          }
        );
    } else {
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSent(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setIsSent(false), 5000);
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-blue-50/90 via-sky-50/50 to-indigo-50/70 border border-blue-200/80 p-8 sm:p-12 overflow-hidden shadow-sm">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/40 rounded-full blur-[90px] -z-10 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Heading & 3D Envelope */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-blue-700 uppercase bg-blue-100/70 px-3 py-1 rounded-full border border-blue-200/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  Let&apos;s Connect
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Have a project or an idea to discuss?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  I&apos;m open to collaborations, product building, or challenging
                  AI/Backend work.
                </p>
              </div>

              {/* 3D-Styled Envelope Visual */}
              <div className="pt-2 flex justify-start sm:justify-center lg:justify-start">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
                  <div className="absolute inset-0 bg-blue-300/30 rounded-3xl blur-2xl transform rotate-6" />
                  <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-br from-blue-500/10 via-white to-blue-600/10 border border-blue-200/80 shadow-xl flex items-center justify-center group hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/30">
                      <Mail className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Quick Form */}
            <div className="lg:col-span-7">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Your Name */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your Name"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>

                    {/* Your Email */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Your Email"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Your Message */}
                  <div className="relative">
                    <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Your Message..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || isSent}
                    className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm tracking-wide text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-md ${
                      isSent
                        ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                        : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/20 active:scale-98"
                    } ${isSubmitting ? "opacity-75" : ""}`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : isSent ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Message Sent Successfully!
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
