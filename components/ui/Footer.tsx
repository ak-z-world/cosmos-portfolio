"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Name */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center shadow-sm">
              AK
            </div>
            <span className="font-bold text-slate-900 text-sm tracking-tight group-hover:text-blue-600 transition-colors">
              Arunkumar Sivakumar
            </span>
          </Link>

          {/* Quick Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <Link
              href="/"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/skills"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Skills
            </Link>
            <Link
              href="/#architecture"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Architecture
            </Link>
            <Link
              href="/contact"
              className="text-xs font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/ak-z-world"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors shadow-xs"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/arunkumar-ai-developer/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:sivaarun10@gmail.com"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Email Arun"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© {new Date().getFullYear()} Arunkumar Sivakumar. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed for high performance & built with Next.js 14 & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
