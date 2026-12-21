import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://akzworld.vercel.app";
const SITE_NAME = "Arunkumar Sivakumar";
const TITLE = "Arunkumar Sivakumar | AI & Backend Systems Engineer";
const DESCRIPTION =
  "Arunkumar Sivakumar builds AI products that ship, solo, end to end. Voice agents, multi-agent systems and RAG platforms in Python and FastAPI, designed, built, deployed and maintained by one engineer. Three AI products built from architecture to production.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8fafc",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Arunkumar Sivakumar",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Arunkumar Sivakumar", url: SITE_URL }],
  creator: "Arunkumar Sivakumar",
  publisher: "Arunkumar Sivakumar",
  category: "technology",
  keywords: [
    // Identity
    "Arunkumar Sivakumar",
    "Arunkumar S",
    "akzworld",
    // Roles and titles
    "AI Engineer",
    "AI & Backend Systems Engineer",
    "GenAI Developer",
    "Generative AI Developer",
    "Agentic AI Developer",
    "LLM Engineer",
    "RAG Engineer",
    "Voice AI Engineer",
    "Backend Engineer",
    "Python Developer",
    "AI Product Engineer",
    // Core AI work
    "AI Agents",
    "Multi-Agent Systems",
    "Agentic AI",
    "Generative AI",
    "LLM Applications",
    "RAG",
    "Retrieval Augmented Generation",
    "Voice AI",
    "Real-time Voice Agents",
    "Conversational AI",
    "Prompt Engineering",
    "LoRA Fine-tuning",
    "QLoRA",
    // Stack
    "Python",
    "FastAPI",
    "Django REST Framework",
    "LangGraph",
    "LangChain",
    "CrewAI",
    "pgvector",
    "PostgreSQL",
    "Hugging Face",
    "PyTorch",
    "Sarvam AI",
    "WebSockets",
    "Docker",
    "AWS",
    "Next.js",
    "React",
    "TypeScript",
    "REST APIs",
    "Multi-tenant SaaS",
    // Products built, descriptive names
    "Multi-Agent Content Platform",
    "Voice AI Agent Platform",
    "AI Lead Management CRM",
    "Clinic Management System",
    "Live Quiz SaaS",
    "AI Resume Builder",
    "Enterprise LMS Platform",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arunkumar Sivakumar — I build AI products that ship, solo, end to end.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

// Structured data: helps Google understand who this site is about and
// connect it to the GitHub and LinkedIn profiles.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arunkumar Sivakumar",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  jobTitle: "AI & Backend Systems Engineer",
  description: DESCRIPTION,
  sameAs: [
    "https://github.com/ak-z-world",
    "https://www.linkedin.com/in/arunkumar-ai-developer",
  ],
  knowsAbout: [
    "Generative AI",
    "Agentic AI",
    "Multi-Agent Systems",
    "Retrieval Augmented Generation",
    "Voice AI",
    "Large Language Models",
    "Python",
    "FastAPI",
    "LangGraph",
    "LangChain",
    "CrewAI",
    "pgvector",
    "PostgreSQL",
    "Docker",
    "Amazon Web Services",
    "Next.js",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-700">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
