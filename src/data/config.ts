export type ProfileDocument = {
  label: string;
  href: string;
};

export type ProfileHighlight = {
  label: string;
  value: string;
};

export type ProfileFocusArea = {
  title: string;
  description: string;
};

export type ProfileQuickFact = {
  label: string;
  value: string;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  "http://localhost:3000";

const config = {
  title: "Raj Patel | AI Software Engineer",
  role: "AI Software Engineer",
  location: "Auckland, New Zealand",
  availability:
    "Open to AI engineering, backend platform, and product-focused full-stack roles.",
  hero: {
    greeting: "Hi, I am",
    description:
      "I build production-grade AI systems, backend services, and full-stack tools that turn complex workflows into reliable products.",
  },
  about: {
    summary:
      "Results-oriented software engineer with 3+ years of experience across AI products, Python backends, geospatial tooling, computer vision pipelines, and polished React interfaces. I enjoy working where research-heavy ideas need to become maintainable systems that real teams can trust.",
    focusAreas: [
      {
        title: "AI Agents and RAG",
        description:
          "LLM-powered assistants, hybrid retrieval, prompt engineering, evaluation loops, and structured guardrails.",
      },
      {
        title: "Backend Engineering",
        description:
          "Python and FastAPI services, async workflows, caching layers, containerized deployments, and CI/CD delivery.",
      },
      {
        title: "Applied Computer Vision",
        description:
          "Detection, classification, and ML platforms that connect model outputs to usable product experiences.",
      },
      {
        title: "Full-Stack Product Work",
        description:
          "Next.js and TypeScript frontends that make technical systems approachable for internal teams and clients.",
      },
    ] as ProfileFocusArea[],
    highlights: [
      { label: "Experience", value: "3+ years" },
      { label: "Parcel pipeline", value: "400GB processed" },
      { label: "Publication", value: "IEEE COMPSAC 2025" },
      { label: "CV platform", value: "0.92 mAP@50" },
    ] as ProfileHighlight[],
    quickFacts: [
      { label: "Current role", value: "Software Engineer at Allsite.ai" },
      {
        label: "Education",
        value: "Master of Applied Technologies, Computing",
      },
      {
        label: "Current focus",
        value: "AI agents, geospatial tooling, code review systems, and CV products",
      },
      {
        label: "Working style",
        value: "Own the system end-to-end, keep the UX practical, and ship with tests",
      },
    ] as ProfileQuickFact[],
  },
  description: {
    long: "Explore Raj Patel's portfolio: an AI software engineer building agentic systems, Python backends, computer vision platforms, geospatial tooling, and full-stack product experiences with React and Next.js.",
    short:
      "Raj Patel is an AI software engineer building production-ready AI systems, backends, and full-stack products.",
  },
  keywords: [
    "Raj Patel",
    "AI Software Engineer",
    "Software Engineer",
    "Python",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "LLM agents",
    "RAG systems",
    "Computer vision",
    "Azure",
    "AWS",
    "geospatial tooling",
  ],
  author: "Raj Patel",
  email: "rajprashantpatel2696@gmail.com",
  site: siteUrl,
  githubUsername: "patelraj8694",
  githubRepo: "",
  documents: [
    {
      label: "AI Resume",
      href: "/assets/resume/raj-patel-ai-resume.pdf",
    },
    {
      label: "SE Resume",
      href: "/assets/resume/raj-patel-software-engineer-resume.pdf",
    },
  ] as ProfileDocument[],
  get ogImg() {
    return `${this.site}/assets/seo/og-image.png`;
  },
  social: {
    linkedin: "https://www.linkedin.com/in/raj-patel-88682924b/",
    github: "https://github.com/patelraj8694",
  },
};

export { config };
