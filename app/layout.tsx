import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arunkumar Sivakumar — AI & Backend Systems Engineer",
  description:
    "Portfolio of Arunkumar Sivakumar — AI & Backend Systems Engineer. Building production AI systems that actually ship — Agents, RAG, voice AI, and secure multi-tenant platforms.",
  keywords: [
    "Arunkumar Sivakumar",
    "AI Engineer",
    "Backend Systems Engineer",
    "Python Developer",
    "Django",
    "FastAPI",
    "Multi-Agent Systems",
    "RAG",
    "Voice AI",
  ],
  openGraph: {
    title: "Arunkumar Sivakumar — AI & Backend Systems Engineer",
    description: "I build production AI systems that actually ship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-700">
        {children}
      </body>
    </html>
  );
}
