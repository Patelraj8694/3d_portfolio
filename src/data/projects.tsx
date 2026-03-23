import { ReactNode } from "react";
import { RiNextjsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiDocker,
  SiFastapi,
  SiPostgresql,
  SiPython,
  SiRedis,
  SiTypescript,
} from "react-icons/si";

export type ProjectSkill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

export type ProjectStackGroup = {
  label: string;
  items: ProjectSkill[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectSection = {
  title: string;
  paragraphs: string[];
};

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  accent: string;
  cover?: string;
  overview: string[];
  outcomes?: string[];
  stacks: ProjectStackGroup[];
  links?: ProjectLink[];
  sections: ProjectSection[];
};

const PROJECT_SKILLS = {
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  fastapi: {
    title: "FastAPI",
    bg: "black",
    fg: "white",
    icon: <SiFastapi />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  typescript: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  docker: {
    title: "Docker",
    bg: "black",
    fg: "white",
    icon: <SiDocker />,
  },
  redis: {
    title: "Redis",
    bg: "black",
    fg: "white",
    icon: <SiRedis />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  agents: {
    title: "Agents",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">AG</span>,
  },
  rag: {
    title: "RAG",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">RAG</span>,
  },
  mcp: {
    title: "MCP-style",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">MCP</span>,
  },
  playwright: {
    title: "Playwright",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">PW</span>,
  },
  websocket: {
    title: "WebSocket",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">WS</span>,
  },
  geospatial: {
    title: "Geospatial",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">GIS</span>,
  },
  gnn: {
    title: "GNN",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">GNN</span>,
  },
  yolo: {
    title: "YOLO",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">YOLO</span>,
  },
  azure: {
    title: "Azure",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">AZ</span>,
  },
  aws: {
    title: "AWS",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">AWS</span>,
  },
  ml: {
    title: "ML Research",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-semibold">ML</span>,
  },
};

const projects: Project[] = [
  {
    id: "miniagent",
    category: "AI Agents",
    title: "Miniagent",
    summary:
      "A production-grade AI agent gateway that streams model output over WebSocket and safely drives browser tools for multi-step workflows.",
    accent:
      "linear-gradient(145deg, rgba(16,185,129,0.35), rgba(14,165,233,0.22), rgba(15,23,42,0.96))",
    overview: [
      "Built from scratch as a realtime agent gateway where model responses stream to clients while the system can navigate, screenshot, click, type, and scroll inside a browser session.",
      "The architecture separates transport, session orchestration, and browser execution so the system stays resilient when one layer fails.",
    ],
    outcomes: [
      "Reduced screenshot token cost by roughly 97% by switching from raw base64 payloads to vision-friendly image blocks.",
      "Covered the system with 197 automated tests using asyncio and AsyncMock-heavy workflows with zero real API calls.",
    ],
    stacks: [
      {
        label: "Core Stack",
        items: [
          PROJECT_SKILLS.python,
          PROJECT_SKILLS.agents,
          PROJECT_SKILLS.mcp,
          PROJECT_SKILLS.playwright,
          PROJECT_SKILLS.websocket,
        ],
      },
      {
        label: "System Focus",
        items: [
          PROJECT_SKILLS.rag,
          PROJECT_SKILLS.redis,
          PROJECT_SKILLS.docker,
        ],
      },
    ],
    sections: [
      {
        title: "Architecture",
        paragraphs: [
          "I designed a typed request/response/event protocol inspired by MCP patterns so tools could be registered cleanly and invoked without coupling the transport layer to agent logic.",
          "Browser automation runs as a separate service, which means active agent sessions can survive browser crashes instead of taking the whole gateway down with them.",
        ],
      },
      {
        title: "Why It Matters",
        paragraphs: [
          "This project pulls together the things I enjoy most: realtime systems, careful API design, evaluation-driven AI engineering, and product thinking around developer workflows.",
        ],
      },
    ],
  },
  {
    id: "code-review-agent",
    category: "Developer AI",
    title: "RAG Code Review Agent",
    summary:
      "An automated review system for pull requests that combines codebase retrieval, prompt engineering, and guardrails before suggestions ever reach developers.",
    accent:
      "linear-gradient(145deg, rgba(244,114,182,0.28), rgba(59,130,246,0.2), rgba(15,23,42,0.96))",
    overview: [
      "Built to review pull requests inside CI/CD by grounding LLM responses against repository context and coding standards instead of free-form guessing.",
      "The goal was practical feedback engineers could trust, not flashy output that looked smart but created extra work.",
    ],
    outcomes: [
      "Integrated hybrid retrieval so the model saw both keyword and embedding-relevant context.",
      "Added evaluation metrics and content guardrails to filter low-confidence or hallucinated suggestions.",
    ],
    stacks: [
      {
        label: "AI Workflow",
        items: [
          PROJECT_SKILLS.python,
          PROJECT_SKILLS.rag,
          PROJECT_SKILLS.agents,
          PROJECT_SKILLS.azure,
        ],
      },
      {
        label: "Delivery",
        items: [
          PROJECT_SKILLS.fastapi,
          PROJECT_SKILLS.redis,
          PROJECT_SKILLS.docker,
        ],
      },
    ],
    sections: [
      {
        title: "Production Focus",
        paragraphs: [
          "I treated this like a reliability problem as much as an AI problem: retrieval quality, prompt structure, and filtering rules all needed to work together to keep the output useful.",
          "The result was a system that fit into the existing engineering workflow instead of asking the team to adapt around the tool.",
        ],
      },
    ],
  },
  {
    id: "civildesign",
    category: "Geospatial Platform",
    title: "CivilDesign and Road Layout Automation",
    summary:
      "A geospatial engineering platform for parcel processing, road enrichment, and automated site-layout workflows built around Python services and spatial logic.",
    accent:
      "linear-gradient(145deg, rgba(250,204,21,0.3), rgba(34,197,94,0.18), rgba(15,23,42,0.96))",
    overview: [
      "This work combined geospatial data engineering with backend product development: cleaning and enriching parcel datasets, exposing capabilities through APIs, and supporting downstream design tools.",
      "It also included graph-based analysis for parcel connections and automation support for road layout generation.",
    ],
    outcomes: [
      "Processed and enriched 400GB of raw parcel data across mixed file formats.",
      "Built reusable spatial logic that could be tested, cached, containerized, and shipped safely.",
    ],
    stacks: [
      {
        label: "Platform Stack",
        items: [
          PROJECT_SKILLS.python,
          PROJECT_SKILLS.fastapi,
          PROJECT_SKILLS.redis,
          PROJECT_SKILLS.docker,
          PROJECT_SKILLS.azure,
        ],
      },
      {
        label: "Domain Focus",
        items: [
          PROJECT_SKILLS.geospatial,
          PROJECT_SKILLS.gnn,
          PROJECT_SKILLS.postgres,
        ],
      },
    ],
    sections: [
      {
        title: "What I Worked On",
        paragraphs: [
          "I helped build the service layer around CivilDesign, integrated caching for validation endpoints, and supported the data pipeline that turns raw parcels into useful, road-aware design inputs.",
          "I also contributed to graph-based parcel analysis and road layout generation tooling, which brought algorithmic reasoning closer to production product workflows.",
        ],
      },
    ],
  },
  {
    id: "apple-leaf-platform",
    category: "Computer Vision",
    title: "Apple Leaf Disease Detection Platform",
    summary:
      "A GPU-accelerated detection platform with multiple YOLO variants, cloud uploads, and live bounding-box feedback delivered through a product-ready web interface.",
    accent:
      "linear-gradient(145deg, rgba(34,197,94,0.28), rgba(59,130,246,0.16), rgba(15,23,42,0.96))",
    overview: [
      "Built as a practical ML platform rather than a notebook demo: model routing, API delivery, frontend visualization, storage integration, and deployment all needed to work together.",
      "The system handles image and video uploads, sends them through multiple model paths, and renders bounding boxes with confidence information back to users.",
    ],
    outcomes: [
      "Reached up to 0.92 mAP@50 and 0.70 mAP@50-95 on validation sets.",
      "Integrated Redis caching to improve response times for frequently accessed predictions and metadata.",
    ],
    stacks: [
      {
        label: "Model and API",
        items: [
          PROJECT_SKILLS.python,
          PROJECT_SKILLS.fastapi,
          PROJECT_SKILLS.yolo,
          PROJECT_SKILLS.redis,
          PROJECT_SKILLS.docker,
        ],
      },
      {
        label: "Product Layer",
        items: [
          PROJECT_SKILLS.next,
          PROJECT_SKILLS.react,
          PROJECT_SKILLS.typescript,
          PROJECT_SKILLS.aws,
        ],
      },
    ],
    sections: [
      {
        title: "End-to-End Delivery",
        paragraphs: [
          "I worked across both the inference pipeline and the user-facing application, which meant solving for speed, clarity, and deployment consistency at the same time.",
          "That full-stack ownership is what makes this project a strong portfolio piece for me: the research work only mattered because the product layer made it usable.",
        ],
      },
    ],
  },
  {
    id: "speech-reconstruction",
    category: "Research",
    title: "Speech Reconstruction Research",
    summary:
      "A published deep-learning research project focused on reconstructing distorted laryngectomised speech using GAN-based approaches and evaluation-driven experimentation.",
    accent:
      "linear-gradient(145deg, rgba(168,85,247,0.28), rgba(251,113,133,0.16), rgba(15,23,42,0.96))",
    overview: [
      "This research explored multiple architectures for reconstructing speech quality and intelligibility, backed by careful feature extraction and objective evaluation methods.",
      "It became a published IEEE COMPSAC 2025 paper, which reflects both the technical depth and the discipline needed to carry the work through to publication.",
    ],
    stacks: [
      {
        label: "Research Stack",
        items: [PROJECT_SKILLS.python, PROJECT_SKILLS.ml, PROJECT_SKILLS.aws],
      },
    ],
    links: [
      {
        label: "DOI",
        href: "https://doi.org/10.1109/COMPSAC65507.2025.00295",
      },
      {
        label: "IEEE Xplore",
        href: "https://ieeexplore.ieee.org/document/11126659",
      },
    ],
    sections: [
      {
        title: "Research Notes",
        paragraphs: [
          "The work involved experimenting across architectures such as GAN variants, selecting useful speech features, and validating results with objective measures like Mel Cepstral Distortion and RMSE.",
          "What I value most about this project is that it strengthened my ability to move from experimentation to evidence, not just from idea to prototype.",
        ],
      },
    ],
  },
];

export default projects;
