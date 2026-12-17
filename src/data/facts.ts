export const facts = {
  name: "Hassnain Abbas",
  role: "AI & Backend Engineer",
  availability: "full-time from 4 January 2027",
  location: "Islamabad, Pakistan",
  education:
    "BS Information Technology, Bahria University Islamabad · 2023 – Jan 2027",
  bio: "I build AI agents and the backend systems they run on, from WhatsApp ordering to Kubernetes diagnostics.",
  links: {
    github: "https://github.com/Hassnain2003",
    linkedin: "https://linkedin.com/in/hassnainzaidi",
    email: "abbashussnain818@gmail.com",
    resume: "/resume",
    pdf: "/Hassnain-Abbas-Resume.pdf",
    call: "https://cal.com/mohammad-hassnain-abbas-jckt0j/30min",
  },
  projects: [
    {
      slug: "agentdine",
      name: "AgentDine",
      category: "Restaurant operations",
      status: "Public preview",
      context:
        "Two-person final-year project at Bahria University. Private source code.",
      description:
        "I co-built a restaurant platform that takes WhatsApp orders in English, Urdu and Roman Urdu, checks stock and sends confirmed orders to the kitchen.",
      tags: ["FastAPI", "LangGraph", "PostgreSQL", "Redis", "Next.js"],
      repo: undefined,
      live: "https://agentdine.tech",
      demo: undefined,
      result:
        "697 backend tests passed locally, including PostgreSQL concurrency tests.",
      detail:
        "A signed webhook enters a PostgreSQL inbox. A background worker calls the AI waiter, applies deterministic kitchen checks and retries replies through an outbox. Staff handle payments, refunds and ingredient stock in a shared dashboard.",
    },
    {
      slug: "kube-triage",
      name: "kube-triage",
      category: "Infrastructure agent",
      status: "Open source",
      description:
        "A read-only agent that investigates Kubernetes incidents, cites the evidence and suggests a fix without changing the cluster.",
      tags: ["Python", "LangGraph", "MCP", "Kubernetes"],
      repo: "https://github.com/Hassnain2003/kube-triage",
      live: undefined,
      demo: "/projects/kube-triage/replay",
      result:
        "29 of 30 diagnoses were correct and supported by evidence across six injected faults.",
      detail:
        "The agent reads cluster state through an MCP server. RBAC blocks writes and secret access. A rule-based evaluation checks each diagnosis.",
    },
    {
      slug: "llm-gateway",
      name: "OpenAI-compatible LLM gateway",
      category: "Inference infrastructure",
      status: "Open source",
      description:
        "A FastAPI gateway that limits traffic per API key, streams model responses and cancels work when clients disconnect.",
      tags: ["FastAPI", "SSE", "Prometheus", "Grafana", "k6"],
      repo: "https://github.com/Hassnain2003/openai-llm-gateway",
      live: undefined,
      demo: undefined,
      result:
        "All 8,393 overload rejections returned HTTP 503 with Retry-After. The queue stayed within four requests.",
      detail:
        "22 tests with 88.85% coverage. GitHub Actions checks Docker builds, infrastructure definitions and a local Kubernetes deployment.",
    },
    {
      slug: "trading-engine",
      name: "Algorithmic trading engine",
      category: "Trading simulation",
      status: "Demo",
      description:
        "Shared execution logic for demo trading and replay, with centralized risk checks and walk-forward evaluation.",
      tags: ["Risk management", "Replay"],
      repo: "https://github.com/Hassnain2003/trading-engine",
      live: undefined,
      demo: undefined,
      result: "Demo only.",
    },
    {
      slug: "cartique",
      name: "D&Z Cartique",
      category: "Commerce",
      status: "Live",
      description:
        "A storefront with stock checks, cash-on-delivery checkout and real-time order tracking.",
      tags: ["React", "Firebase"],
      repo: "https://github.com/Hassnain2003/E-commerce-Website-live",
      live: "https://dz-cartique.web.app",
      demo: undefined,
      result: "Live storefront.",
    },
    {
      slug: "qlss",
      name: "QLSS",
      category: "Mobile",
      status: "Open source",
      description:
        "An appointment app for Bahria University with live queue positions, wait estimates and café seat booking.",
      tags: ["Flutter", "Firestore"],
      repo: "https://github.com/Hassnain2003/QLSS",
      live: undefined,
      demo: undefined,
      result: "Token-based booking with role-specific staff views.",
    },
  ],
  experience: [
    {
      employer: "Codroon",
      role: "Full-Stack Developer Intern",
      period: "Aug – Oct 2025",
      location: "Remote",
      description: [
        "Built authentication and role-based access endpoints with Node.js and PostgreSQL.",
        "Translated Figma designs into React interfaces and integrated REST APIs across 10+ modules.",
      ],
    },
    {
      employer: "Delta Plus",
      role: "Software Developer · Contract",
      period: "Feb – May 2025",
      location: "Rawalpindi",
      description: [
        "Digitized paper workflows across 12 departments in three weeks using Firebase, Firestore and Cloud Functions.",
        "Delta Plus reported a 70% reduction in document retrieval time after rollout.",
      ],
    },
  ],
  skills: [
    {
      area: "AI systems",
      items: ["LangGraph", "LangChain", "MCP", "Groq", "LLM evaluation"],
    },
    {
      area: "Backend",
      items: ["Python", "FastAPI", "Node.js", "REST", "WebSockets", "SSE"],
    },
    {
      area: "Infrastructure",
      items: ["Docker", "Kubernetes", "Helm", "Terraform", "GitHub Actions"],
    },
    {
      area: "Data & observability",
      items: ["PostgreSQL", "Redis", "Firestore", "Prometheus", "Grafana"],
    },
  ],
  leadership: [
    {
      organization: "YOTA",
      role: "Competitive programming coordinator",
      period: "2024–2025",
    },
    {
      organization: "Google Developer Student Club",
      role: "Core team",
      period: "2023–2024",
    },
  ],
} as const;
export type Project = (typeof facts.projects)[number];
