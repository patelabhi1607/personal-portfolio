import emoji from "react-easy-emoji";
import {
  CertificationType,
  EducationType,
  ExperienceType,
  FeedbackType,
  ProjectType,
  SkillsSectionType,
  SkillBarsType,
  SEODataType,
  SocialLinksType,
  GreetingsType,
} from "./types/sections";

export const greetings: GreetingsType = {
  name: "Abhishek Patel",
  title: "Hi all, I'm Abhishek",
  description:
    "Senior Software Engineer specializing in backend, applied AI, and security — 6 years building distributed systems, microservices, and event-driven architectures in Python (FastAPI, Django, Kafka, Kubernetes). I pair GenAI engineering (RAG, agentic workflows, MCP, LLM evaluation) with hands-on security: IAM for a multi-tenant B2B SaaS platform at Hitachi Digital, SIEM integrations at Qualys, and 25+ Splunk apps. Creator of Splunkbase, a large-scale enterprise app marketplace.",
  resumeLink:
    "https://docs.google.com/document/d/14ixR5X48mip23jT-PdJit7stRGBG6CkP-os26Ykq1AY/edit",
};

export const openSource = {
  githubUserName: "patelabhi1607",
};

export const contact = {};

export const socialLinks: SocialLinksType = {
  url: "https://personal-portfolio-fawn-seven-44.vercel.app",
  linkedin: "https://www.linkedin.com/in/abhishek-patel-12221816a/",
  github: "https://github.com/patelabhi1607",
  twitter: "https://twitter.com/imabhishek1698",
  instagram: "https://www.instagram.com/abhiiptel/",
};

export const skillsSection: SkillsSectionType = {
  title: "What I do",
  subTitle: "SENIOR SOFTWARE ENGINEER — BACKEND, APPLIED AI & SECURITY",
  data: [
    {
      title: "Backend & Distributed Systems",
      lottieAnimationFile: "/lottie/skills/fullstack.json",
      skills: [
        emoji("⚡ Building high-throughput async APIs with FastAPI, Django & Flask (Python 3 asyncio)"),
        emoji("⚡ Designing event-driven microservices with Kafka, RabbitMQ, Celery & WebSockets"),
        emoji("⚡ High- and low-level design (HLD/LLD) for multi-tenant SaaS: idempotency, rate limiting, caching & back-pressure"),
      ],
      softwareSkills: [
        { skillName: "Python",     iconifyTag: "logos:python" },
        { skillName: "FastAPI",    iconifyTag: "logos:fastapi-icon" },
        { skillName: "Django",     iconifyTag: "logos:django-icon" },
        { skillName: "Flask",      iconifyTag: "skill-icons:flask-dark" },
        { skillName: "Celery",     iconifyTag: "simple-icons:celery" },
        { skillName: "Kafka",      iconifyTag: "simple-icons:apachekafka" },
        { skillName: "RabbitMQ",   iconifyTag: "logos:rabbitmq-icon" },
        { skillName: "PostgreSQL", iconifyTag: "logos:postgresql" },
        { skillName: "MongoDB",    iconifyTag: "logos:mongodb-icon" },
        { skillName: "Redis",      iconifyTag: "logos:redis" },
        { skillName: "GraphQL",    iconifyTag: "logos:graphql" },
        { skillName: "gRPC",       iconifyTag: "devicon:grpc" },
      ],
    },
    {
      title: "AI / GenAI Engineering",
      lottieAnimationFile: "/lottie/skills/ethereum.json",
      skills: [
        emoji("⚡ Production RAG — hybrid retrieval (HNSW), reranking, semantic caching & hallucination mitigation"),
        emoji("⚡ Agent-based workflows with MCP tool servers & tool calling (Claude Code, Devin); prompt engineering"),
        emoji("⚡ LLM evaluation harnesses and LoRA fine-tuning served on vLLM"),
      ],
      softwareSkills: [
        { skillName: "Claude",      iconifyTag: "simple-icons:claude" },
        { skillName: "LangChain",   iconifyTag: "simple-icons:langchain" },
        { skillName: "OpenAI",      iconifyTag: "simple-icons:openai" },
        { skillName: "HuggingFace", iconifyTag: "logos:hugging-face-icon" },
        { skillName: "Pinecone",    iconifyTag: "logos:pinecone" },
        { skillName: "PyTorch",     iconifyTag: "logos:pytorch-icon" },
        { skillName: "Pandas",      iconifyTag: "logos:pandas-icon" },
        { skillName: "NumPy",       iconifyTag: "logos:numpy" },
      ],
    },
    {
      title: "Security & IAM",
      lottieAnimationFile: "/lottie/skills/cloudinfra.json",
      skills: [
        emoji("⚡ IAM for multi-tenant SaaS: Just-In-Time access, SSO & TOTP/MFA (Descope, Auth0)"),
        emoji("⚡ Every auth method behind one Principal — OAuth2/OIDC, SAML 2.0, WebAuthn passkeys, JWT"),
        emoji("⚡ Policy engine with RBAC, ReBAC (Zanzibar-style) & ABAC; secure coding & vuln remediation"),
      ],
      softwareSkills: [
        { skillName: "Auth0",    iconifyTag: "logos:auth0-icon" },
        { skillName: "Okta",     iconifyTag: "logos:okta" },
        { skillName: "Keycloak", iconifyTag: "simple-icons:keycloak" },
        { skillName: "JWT",      iconifyTag: "logos:jwt-icon" },
        { skillName: "OIDC",     iconifyTag: "simple-icons:openid" },
        { skillName: "WebAuthn", iconifyTag: "simple-icons:webauthn" },
        { skillName: "OWASP",    iconifyTag: "simple-icons:owasp" },
      ],
    },
    {
      title: "Cloud, DevOps & Observability",
      lottieAnimationFile: "/lottie/skills/cloudinfra.json",
      skills: [
        emoji("⚡ Containerised workloads on Kubernetes (Devtron, CronJobs) & AWS (EC2, ECS, S3, Lambda, SQS, IAM)"),
        emoji("⚡ 25+ Splunk apps (ES, ITSI) and SIEM integrations for threat detection"),
        emoji("⚡ Observability with Datadog, Observe, Prometheus & OpenTelemetry tracing; CI/CD pipelines"),
      ],
      softwareSkills: [
        { skillName: "AWS",            iconifyTag: "logos:aws" },
        { skillName: "Docker",         iconifyTag: "logos:docker-icon" },
        { skillName: "Kubernetes",     iconifyTag: "logos:kubernetes" },
        { skillName: "GitHub Actions", iconifyTag: "logos:github-actions" },
        { skillName: "Splunk",         iconifyTag: "simple-icons:splunk" },
        { skillName: "Datadog",        iconifyTag: "logos:datadog" },
        { skillName: "Prometheus",     iconifyTag: "logos:prometheus" },
        { skillName: "Grafana",        iconifyTag: "logos:grafana" },
        { skillName: "OpenSearch",     iconifyTag: "logos:opensearch" },
        { skillName: "Nginx",          iconifyTag: "logos:nginx" },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  { Stack: "Backend & Distributed Systems (Python / FastAPI / Django)", progressPercentage: "95" },
  { Stack: "Security Observability (Splunk ES/ITSI · Datadog)",         progressPercentage: "90" },
  { Stack: "Security & IAM (OAuth2 / SAML / RBAC·ReBAC·ABAC)",          progressPercentage: "88" },
  { Stack: "AI / GenAI (RAG / Agents / LLM Eval)",                     progressPercentage: "88" },
  { Stack: "Cloud & DevOps (Kubernetes / AWS / Docker)",               progressPercentage: "82" },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: "Dharmsinh Desai University",
    subHeader: "B.E. in Information Technology — CGPA 8.11",
    duration: "June 2017 – June 2021",
    desc: "Bachelor of Engineering focused on software engineering, data structures, algorithms, and systems. Nadiad, Gujarat, India.",
    grade: "CGPA 8.11",
    descBullets: [
      "AWS Certified Developer (in progress)",
      "500+ LeetCode problems solved · 5★ HackerRank (Python, Problem Solving)",
      "Ranked 3rd in NCAT (National Creativity & Aptitude Test) — represented the university nationally",
    ],
  },
];

export const certifications: CertificationType[] = [
  {
    name: "Claude Certified Architect - Foundations",
    issuer: "Anthropic",
    issued: "Dec 2026",
    expires: "Dec 2027",
    credentialId: "fc2b2ec9-b06b-4ac5-a1b7-8659f655794d",
    credentialUrl: "https://www.credly.com/badges/fc2b2ec9-b06b-4ac5-a1b7-8659f655794d",
    badge: "/img/certifications/claude-certified-architect-foundations.png",
    skills: ["AI System Design", "Claude Agent SDK", "Claude Code configuration", "Context Management", "Generative AI Architecture", "Large Language Models (LLMs)", "Multi-Agent Orchestration", "Production reliability", "Prompt Engineering", "Structured output", "Tool & MCP design"],
  },
  {
    name: "Claude Certified Developer - Professional",
    issuer: "Anthropic",
    issued: "Dec 2026",
    expires: "Dec 2027",
    credentialId: "cf68fd29-131a-497f-bad9-ee157b2e0ad9",
    credentialUrl: "https://www.credly.com/badges/cf68fd29-131a-497f-bad9-ee157b2e0ad9",
    badge: "/img/certifications/claude-certified-developer-professional.png",
    skills: ["AI Agent Security", "AI Incident Response", "Agent Fleet Operations", "Claude Reliability", "Cost and Latency", "LLM Evaluation", "LLM Observability", "Multi-Agent Orchestration", "Optimization", "Engineering"],
  },
  {
    name: "Claude Certified Developer - Foundations",
    issuer: "Anthropic",
    issued: "Dec 2026",
    expires: "Dec 2027",
    credentialId: "22feeb33-4296-425b-a722-50f4f170cdca",
    credentialUrl: "https://www.credly.com/badges/22feeb33-4296-425b-a722-50f4f170cdca",
    badge: "/img/certifications/claude-certified-developer-foundations.png",
    skills: ["Agent development", "Application Security", "Claude API integration", "Context engineering", "Eval & debugging", "MCP Server Development", "Model Optimization", "Prompt Engineering"],
  },
  {
    name: "Claude Certified Associate - Foundations",
    issuer: "Anthropic",
    issued: "Nov 2026",
    expires: "Nov 2027",
    credentialId: "c8d99605-ed48-451f-8bf2-4a49cc7db098",
    credentialUrl: "https://www.credly.com/badges/c8d99605-ed48-451f-8bf2-4a49cc7db098",
    badge: "/img/certifications/claude-certified-associate-foundations.png",
    skills: ["Claude Projects", "Knowledge Management", "Model Selection", "Output evaluation", "Prompt Engineering", "Responsible AI", "Troubleshooting", "Workflow Integration"],
  },
  {
    name: "Software Architecture",
    issuer: "University of Alberta (Coursera)",
    issued: "Apr 2023",
    credentialId: "6GSDCSM6R69N",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/6GSDCSM6R69N",
  },
  {
    name: "Back-End Development Coursework",
    issuer: "Meta (Coursera) · 6 course certificates",
    issued: "Sep 2022 – May 2023",
    courses: [
      { name: "Django Web Framework", url: "https://www.coursera.org/account/accomplishments/verify/N63LJGH3YLHC" },
      { name: "APIs", url: "https://www.coursera.org/account/accomplishments/verify/FPJW9V5MZ36T" },
      { name: "Databases for Back-End", url: "https://www.coursera.org/account/accomplishments/verify/YPMEPU59USF4" },
      { name: "Programming in Python", url: "https://www.coursera.org/account/accomplishments/verify/Y3PTAXE4E2PK" },
      { name: "Version Control", url: "https://www.coursera.org/account/accomplishments/verify/J98XYJBU9NF9" },
      { name: "Intro to Back-End Development", url: "https://www.coursera.org/account/accomplishments/verify/FVBPPE5A8XYB" },
    ],
  },
];

export const experience: ExperienceType[] = [
  {
    role: "Senior Software Engineer",
    company: "Hitachi Digital (ex-GlobalLogic)",
    companyLogo: "/img/icons/common/globallogic_logo.svg",
    date: "May 2026 – Present",
    desc: "Backend, IAM, and applied-AI engineering for a multi-tenant B2B SaaS platform.",
    descBullets: [
      "Build backend services in Python 3, Django & FastAPI for a multi-tenant B2B SaaS platform, deployed on Kubernetes via Devtron with scheduled CronJobs and Swagger-generated service clients.",
      "Built Just-In-Time (JIT) access — an IAM capability on Descope letting users switch organizations without re-authenticating; added TOTP-based MFA to strengthen account security.",
      "Developed an event-driven signals pipeline on Kafka that emits signals whenever new activity occurs within an organization.",
      "Created an agentic AI workflow (Claude Code, Devin) that remediates vulnerable code paths and accelerates delivery, with tools connected via MCP (Model Context Protocol).",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Qualys",
    companyLogo: "/img/icons/common/qualys_logo.svg",
    date: "Dec 2025 – Apr 2026",
    desc: "Strengthened Qualys Connectors and SIEM integrations for reliable security data ingestion and correlation across enterprise security platforms.",
    descBullets: [
      "Developed and enhanced Qualys Connectors and SIEM integrations, enabling reliable security data ingestion, normalization, and correlation across multiple security platforms.",
      "Built scalable backend services for real-time security event processing, improving observability, integration efficiency, and performance in cloud-based security environments.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Crest Data Systems",
    companyLogo: "/img/icons/common/crest_data_systems_logo.jpeg",
    date: "Dec 2020 – Nov 2025",
    desc: "Created Splunkbase and led backend/full-stack development of 25+ enterprise Splunk apps, SIEM integrations, and internal platforms for Fortune 500 clients.",
    descBullets: [
      "Led backend and UI development of Splunkbase, architecting Django services with PostgreSQL, event-driven workflows, and Kubernetes deployments.",
      "Led end-to-end development of 25+ Splunk apps and add-ons (dashboards, parsing, alerting, threat-detection correlation searches) integrated with Enterprise Security (ES), ITSI, and Observability.",
      "Designed Datadog and Cisco Splunk integrations; optimized data transfer and load balancing, improving monitoring efficiency by 25%.",
      "Implemented back-pressure and compression for high-volume ingestion, cutting memory usage by 15%.",
      "Built the Splunk App Review Portal (TypeScript, Next.js, Django), increasing submission processing speed by 50% under high load.",
      "Engineered a Virtual Machine Management System (Python, React, MongoDB, Redis, Docker), reducing deployment time by 40%; resolved 100+ high-priority customer issues within SLA.",
    ],
  },
];

export const projects: ProjectType[] = [
  {
    name: "JobPilot — AI Job Application Platform",
    desc: "Ingests live postings (Greenhouse, Lever, Remotive), infers target roles from the user's profile and GitHub, and ranks jobs by an explainable 0–100 Response Likelihood score. Uses Claude to tailor ATS résumés and cover letters per job, runs a nightly auto-apply scheduler with a full audit log, and ships an MV3 browser extension that fills employer forms but never submits. FastAPI + PostgreSQL + Redis + Claude + React/TypeScript.",
    github: "https://github.com/patelabhi1607/jobpilot",
  },
  {
    name: "Grounded RAG Pipeline",
    desc: "Hybrid retrieval (BM25 + embeddings in an HNSW index, fused via Reciprocal Rank Fusion), cross-encoder reranking, and semantic caching; answers carry citations, pass an NLI groundedness check, and abstain when retrieval confidence is low. A continuous LLM-eval harness (recall@k / nDCG / MRR / faithfulness / abstention-F1) and a fine-tuning subsystem (embedder, reranker, LoRA generator) with leakage-guarded splits — p50 591 ms / p95 1.0 s with per-stage tracing. FastAPI + Celery + OpenSearch + PostgreSQL + Redis + Claude + vLLM.",
    github: "https://github.com/patelabhi1607/rag_pipeline",
  },
  {
    name: "Multi-Tenant IAM Platform",
    desc: "Unifies every major auth method behind one Principal abstraction — JWT rotation with reuse detection, TOTP + recovery codes, WebAuthn passkeys, magic links, OIDC social login, SAML 2.0 SSO, and an OAuth2 provider (PKCE, device flow). A Policy Decision Point combines RBAC, ACL, ownership, Zanzibar-style ReBAC, and ABAC with deny-overrides, returning the deciding model and a full decision trace. FastAPI + PostgreSQL + Redis + React/TypeScript.",
    github: "https://github.com/patelabhi1607/iam_platform",
  },
  {
    name: "Real-time Chat API",
    desc: "WhatsApp-class chat backend using Kafka as a durable, ordered message log and Redis Pub/Sub for cross-instance WebSocket fan-out. Direct + group chats, presence, typing indicators, read receipts, reactions, replies, edit/delete, message search, and group admin. FastAPI + WebSockets + PostgreSQL + Redis + Kafka + React/TypeScript.",
    github: "https://github.com/patelabhi1607/realtime_chat_api",
  },
  {
    name: "Payment System API",
    desc: "Stripe-style payment backend demonstrating idempotency keys (no double charges), cryptographically signed webhook verification, and a Kafka event stream fanned out to independent, idempotent consumers for receipts, double-entry ledger, and analytics. Refunds, subscriptions, and PCI-safe design. FastAPI + PostgreSQL + Redis + Kafka + React/TypeScript.",
    github: "https://github.com/patelabhi1607/payment_system_api",
  },
];

export const feedbacks: FeedbackType[] = [
  {
    name: "Mandiant Advantage",
    feedback:
      "Abhishek's Splunk integration was seamless — the attention to detail and data accuracy surpassed our expectations. Highly recommended.",
  },
  {
    name: "DataDog INC",
    feedback:
      "The DataDog integration Abhishek delivered was production-ready from day one. Outstanding professionalism and engineering depth.",
  },
];

export const showContactUs: boolean = true;

export const seoData: SEODataType = {
  title: "Abhishek Patel — Senior Software Engineer (Backend · AI · Security)",
  description:
    "Senior Software Engineer specializing in backend, applied AI, and security. Python, FastAPI, Django, Kafka, Kubernetes, RAG & agentic AI, IAM (OAuth2/SAML/RBAC), and Splunk/SIEM.",
  author: "Abhishek Patel",
  image:
    "https://avatars.githubusercontent.com/u/51072743?s=400&u=6c8267aec613ac8d3c5069a411e6e30965cbc72e&v=4",
  url: "https://personal-portfolio-fawn-seven-44.vercel.app",
  keywords: [
    "Abhishek Patel",
    "Senior Software Engineer",
    "Backend Engineer",
    "AI Engineer",
    "GenAI",
    "RAG",
    "IAM",
    "Security",
    "Python",
    "FastAPI",
    "Splunk",
  ],
};
