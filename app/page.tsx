"use client";

import { useEffect } from "react";
import Nav from "@/components/ui/Nav";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/ui/Footer";

export default function Home() {
  // Initialize EmailJS safely
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js";
    script.async = true;
    script.onload = () => {
      (window as any).emailjs?.init("SyRCH9oGShrPj4VH-");
    };
    document.head.appendChild(script);
    return () => {
      try {
        document.head.removeChild(script);
      } catch (e) {
        // ignore if already unmounted
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-700">
      {/* Navigation */}
      <Nav />

      {/* Main Sections */}
      <main className="flex-1 w-full">
        {/* ① Hero with Arun's Photo, Code Badge, 3D Ribbon & Stats Bar */}
        <HeroSection />

        {/* ② About Narrative, Quote & Tech Stack */}
        <AboutSection />

        {/* ③ Products I've Built & Managed (Featured CRM + 6 Products) */}
        <ProjectsSection />

        {/* ④ Architecture & Leadership Principles */}
        <ArchitectureSection />

        {/* ⑤ Let's Connect CTA & Quick Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
