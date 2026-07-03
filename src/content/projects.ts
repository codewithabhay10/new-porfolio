export interface Project {
  id: string;
  designator: string;
  title: string;
  subtitle: string;
  dates: string;
  badge?: string;
  summary: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  demoLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "not-cursor",
    designator: "U1",
    title: "Not Cursor",
    subtitle: "Local AI Coding Agent",
    dates: "Jan – Feb 2026",
    summary:
      "An autonomous coding agent turning natural-language prompts into multi-file Git commits — a LangGraph state machine on a local Ollama LLM, with a human-in-the-loop review gate over streamed diffs.",
    tech: ["Python", "LangGraph", "Flask", "Ollama"],
    image: "/not-cursor.png",
    github: "https://github.com/codewithabhay10/not-cursor-main",
  },
  {
    id: "sahay",
    designator: "U2",
    title: "Sahay",
    subtitle: "Welfare Scheme Assistant",
    dates: "Sep – Dec 2025",
    badge: "★ SIH 2025 WINNER",
    summary:
      "A multilingual, voice-first RAG assistant (Sentence-Transformers → ChromaDB → Gemini) grounded in a source-attributed scheme knowledge base across 9 Indian languages, plus a forged-certificate detection engine.",
    tech: ["FastAPI", "Gemini", "ChromaDB", "Next.js"],
    image: "/Sahay.jpg",
    github: "https://github.com/codewithabhay10/SIH-Project-Sahay",
    demo: "https://sih-project-sahay.vercel.app",
    demoLabel: "Live demo",
  },
  {
    id: "healthchat",
    designator: "U3",
    title: "HealthChat",
    subtitle: "AI Telemedicine Platform",
    dates: "Mar – Jun 2025",
    summary:
      "A voice-first telemedicine platform with Jitsi (WebRTC) video and live translation, a TensorFlow intent classifier routing patient messages, and a two-stage OCR pipeline parsing handwritten prescriptions.",
    tech: ["React", "FastAPI", "TensorFlow", "MongoDB"],
    image: "/Health-chat-nexus.png",
    github: "https://github.com/codewithabhay10/health-chat-nexus",
    demo: "https://health-chat-nexus.vercel.app",
    demoLabel: "Live demo",
  },
  {
    id: "shaktiguard",
    designator: "U4",
    title: "ShaktiGuard",
    subtitle: "Women's Safety Platform",
    dates: "2024",
    summary:
      "A safety platform combining safe-path navigation, one-tap SOS alerts via Twilio, and deepfake detection to counter image-based abuse — designed around real emergency-response workflows.",
    tech: ["React", "Node.js", "Twilio"],
    image: "/women-safety.png",
    github: "https://github.com/codewithabhay10/womenSafety",
    demo: "https://youtube.com/watch?v=7LM3aXWTesc",
    demoLabel: "Watch demo",
  },
];
