const BASE = import.meta.env.BASE_URL;

export const heroData = {
  name: "Smil Raj Thakur",
  preferredName: "Link",
  title: "Fullstack Engineer",
  currently: { company: "inception42", url: "https://inception42.ai" },
  rotating: ["microfrontends at scale", "multi-agent AI apps", "Go and Python backends", "things people use"],
  description:
    "Fullstack engineer specialising in microfrontend architecture and AI-native products. I ship production Angular and React systems, Go and Python services, and agentic LLM apps end to end, from API design to deployment.",
  links: {
    github: "https://github.com/smil-thakur",
    linkedin: "https://linkedin.com/in/smil-raj-thakur",
    email: "mailto:smil.raj.thakur@gmail.com",
  },
};

export const aboutData = {
  paragraphs: [
    "I like owning a problem from the first sketch to the deploy button. Most of my working days have been spent on microfrontends for EdTech platforms used by tens of thousands of educators, where the hard parts are boundaries, contracts and keeping a large team out of each other's way.",
    "Outside work I build AI-native tools: multi-agent debate rooms, structure-aware RAG, a renderer that turns a story idea into a 3D video. I care about the unglamorous parts too: deterministic output, honest error states and code that is easy to delete.",
  ],
  education: {
    university: "Adani Institute of Infrastructure Engineering",
    degree: "B.E., Information and Communication Technology",
    cgpa: "9.10 / 10",
    duration: "2020 – 2024",
  },
  award: "AU-IQM Hackathon, 1st place in 2022 and 2023",
  skills: [
    { category: "Frontend", items: ["Angular", "React", "TypeScript", "Module Federation"] },
    { category: "Backend", items: ["Go", "Python", "FastAPI", "REST"] },
    { category: "AI", items: ["Claude API", "Gemini API", "RAG", "Agentic frameworks", "LLM orchestration"] },
    { category: "Cloud", items: ["Google Cloud Run", "AWS (S3, EC2, Bedrock)", "Docker", "CI/CD"] },
    { category: "Languages", items: ["C++", "TypeScript", "Python", "SQL", "Go", "Rust"] },
  ],
};

export interface ExperienceItem {
  company: string;
  url: string;
  logo: string;
  role: string;
  location?: string;
  duration: string;
  current?: boolean;
  summary?: string;
  details: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    company: "inception42",
    url: "https://inception42.ai",
    logo: `${BASE}logos/inception42.png`,
    role: "Fullstack Developer",
    // TODO(Smil): confirm the start month.
    duration: "Dec 2026 – Present",
    current: true,
    summary: "Building agentic AI products across the stack at inception42, G42's applied AI company.",
    details: [],
  },
  {
    company: "Zeus Learning",
    url: "https://www.zeuslearning.com",
    logo: `${BASE}logos/zeus-mark.svg`,
    role: "Software Engineer",
    location: "Mumbai",
    duration: "Jan 2024 – Nov 2026",
    details: [
      "Architected an Angular microfrontend (Module Federation) for a national K-8 science platform used by 1,000+ educators across US districts, owning the exit-card flow from authoring to evaluation.",
      "Designed a React question-bank MFE for a teacher certification platform with 90,000+ educators across 3,100+ districts, shipping 5+ reusable components across two federated MFEs.",
      "Built Mastery Path, a two-MFE adaptive testing flow with backend scoring thresholds, branching and edge cases like partial attempts, retakes and ties.",
      "Streamed media to the browser through S3 presigned URLs, with no server-side download or storage.",
      "Led an Angular 16 to 18 migration; Sass automation scripts cut upgrade effort by 10%.",
      "Found and contained an Angular Material style-encapsulation leak affecting the whole frontend team, cutting related rework by 70%.",
    ],
  },
];

export interface ProjectData {
  title: string;
  slug: string;
  tagline: string;
  tech: string[];
  year: string;
  duration: string;
  description: string;
  github?: string;
  link?: string;
  youtube?: string;
  image?: string;
  /** Raw GitHub URL to fetch the README.md content at runtime. */
  readmeUrl?: string;
  /** Shown when the repository is private. */
  note?: string;
}

export const projectsData: ProjectData[] = [
  {
    title: "Theatre",
    slug: "theatre",
    tagline: "Turns a story idea into a 3D video with voices and sound",
    tech: ["TypeScript", "Babylon.js", "Go", "Gemini", "Playwright", "ffmpeg"],
    year: "2026",
    duration: "Nov 2026 – Present",
    description:
      "Describe a story, or write the scene as JSON, and Theatre renders it as a 3D video with characters, physics, voices in English and Hindi, subtitles and sound. A Go server plans and edits stories with Gemini and checks every script with the same TypeScript rules the renderer uses. Frames are rendered deterministically in headless Chromium, so the same script gives the same pixels every time. Seven visual styles, including an HD PS2-era look built from CC0 MakeHuman bodies.",
    image: `${BASE}projects/theatre.jpg`,
    note: "The repository is private for now.",
  },
  {
    title: "Snip",
    slug: "snip",
    tagline: "A social platform with rich posts, threads and search",
    tech: ["React", "TypeScript", "Go", "Firebase", "Cloud Run", "Cloud Build"],
    year: "2026",
    duration: "Jul 2026 – Present",
    description:
      "Rich-text posts, nested comments, follow graphs and full-text search, deployed on Cloud Run with Docker and Cloud Build. Built with an AI-paired workflow and Playwright verification that caught real bugs: a cross-SDK serialisation mismatch, a re-render regression and a navigation race.",
    github: "https://github.com/smil-thakur/Snip",
    link: "https://smil-thakur.github.io/Snip",
    image: "https://raw.githubusercontent.com/smil-thakur/Snip/main/docs/screenshots/feed-light.png",
    readmeUrl: "https://raw.githubusercontent.com/smil-thakur/Snip/main/README.md",
  },
  {
    title: "Boardroom",
    slug: "boardroom",
    tagline: "Pitch to an AI C-suite that argues back",
    tech: ["React", "TypeScript", "FastAPI", "WebSockets", "Gemini", "Groq"],
    year: "2026",
    duration: "Apr 2026 – Present",
    description:
      "A multi-agent debate platform. A Conductor agent orchestrates five executive personas (CEO, CFO, CMO, CTO, CPO) in real-time pitch simulations over WebSockets, with dual LLM routing: the Conductor reasons, the personas discuss.",
    github: "https://github.com/smil-thakur/Boardroom.frontend",
    image: "https://raw.githubusercontent.com/smil-thakur/Boardroom.frontend/main/readme_assets/welcome-screen.png",
    readmeUrl: "https://raw.githubusercontent.com/smil-thakur/Boardroom.frontend/main/README.md",
  },
  {
    title: "AST-Chunking RAG",
    slug: "ast-rag",
    tagline: "Code retrieval that cuts along the syntax tree",
    tech: ["Go", "tree-sitter", "Gemini embeddings"],
    year: "2026",
    duration: "Aug 2026",
    description:
      "A structure-aware RAG proof of concept. Code is chunked by its abstract syntax tree instead of by line count, embedded with Gemini, retrieved by cosine similarity and answered with grounded context. It adapts the core idea of the cAST paper into a working end-to-end pipeline.",
    github: "https://github.com/smil-thakur/AST-chunking-RAG",
    readmeUrl: "https://raw.githubusercontent.com/smil-thakur/AST-chunking-RAG/main/README.md",
  },
  {
    title: "Gym Noob",
    slug: "gym-noob",
    tagline: "A workout planner PWA that knows your gym's machines",
    tech: ["React", "shadcn/ui", "Express", "MongoDB Atlas", "PWA"],
    year: "2026",
    duration: "Dec 2026",
    description:
      "Installs on iOS and Android. Plans daily workouts from about 110 exercises to fit your profile and the exact machines your gym has, lets you swap any exercise for one that works the same muscles, tracks streaks and Indian-food calories, and syncs Apple Health steps through an iOS Shortcut.",
    github: "https://github.com/smil-is-vibe-coding/gym-noob",
    link: "https://smil-is-vibe-coding.github.io/gym-noob/",
    readmeUrl: "https://raw.githubusercontent.com/smil-is-vibe-coding/gym-noob/main/README.md",
  },
  {
    title: "Socially",
    slug: "socially",
    tagline: "AI-generated resumes and shareable profile grids",
    tech: ["Angular", "Python", "Gemini API", "Firebase"],
    year: "2025",
    duration: "Nov 2025 – Present",
    description:
      "An AI-first profile platform with a Gemini-powered agentic pipeline that generates styled, shareable LaTeX resumes. A custom JSON component schema constrains generation to a structured spec, cutting token use and improving accuracy over free-form output.",
    github: "https://github.com/smil-thakur/Socially",
    link: "https://smil-thakur.github.io/Socially/bento-viewer/smil.raj.thakur@gmail.com",
    image: "https://github.com/user-attachments/assets/cd882a06-185f-4543-895a-96e080f3adaf",
    readmeUrl: "https://raw.githubusercontent.com/smil-thakur/Socially/main/README.md",
  },
  {
    title: "Clippy",
    slug: "clippy",
    tagline: "A desktop assistant that searches, summarises and runs commands",
    tech: ["Python", "Flet", "Gemini API", "Agno"],
    year: "2024",
    duration: "Oct – Dec 2024",
    description:
      "A cross-platform AI assistant that pairs fast file search with agents that summarise local files, read documentation and run terminal routines, with a router agent delegating to tightly scoped sub-agents.",
    github: "https://github.com/smil-thakur/global-agent-hackathon-may-2025/tree/main/submissions/Clippy",
    youtube: "https://www.youtube.com/watch?v=D_rcu602wCc",
    image:
      "https://raw.githubusercontent.com/smil-thakur/global-agent-hackathon-may-2025/main/submissions/Clippy/src/assets/clippy-alpha3-multi-agent.gif",
    readmeUrl:
      "https://raw.githubusercontent.com/smil-thakur/global-agent-hackathon-may-2025/main/submissions/Clippy/README.md",
  },
];
