# Hassnain Abbas

Generated from `facts.ts` with `npm run facts:sync`.

AI & Backend Engineer · Islamabad, Pakistan · Available full-time from 4 January 2027

I build AI agents and the backend systems they run on, from WhatsApp ordering to Kubernetes diagnostics.

BS Information Technology, Bahria University Islamabad · 2023 – Jan 2027

## Contact

- github — https://github.com/Hassnain2003
- linkedin — https://linkedin.com/in/hassnainzaidi
- email — abbashussnain818@gmail.com
- resume — /resume
- pdf — /Hassnain-Abbas-Resume.pdf
- call — https://cal.com/mohammad-hassnain-abbas-jckt0j/30min

## Projects

### AgentDine

Public preview

Two-person final-year project at Bahria University. Private source code.

I co-built a restaurant platform that takes WhatsApp orders in English, Urdu and Roman Urdu, checks stock and sends confirmed orders to the kitchen.

A signed webhook enters a PostgreSQL inbox. A background worker calls the AI waiter, applies deterministic kitchen checks and retries replies through an outbox. Staff handle payments, refunds and ingredient stock in a shared dashboard.

697 backend tests passed locally, including PostgreSQL concurrency tests.

FastAPI, LangGraph, PostgreSQL, Redis, Next.js

https://agentdine.tech

### kube-triage

Open source

A read-only agent that investigates Kubernetes incidents, cites the evidence and suggests a fix without changing the cluster.

The agent reads cluster state through an MCP server. RBAC blocks writes and secret access. A rule-based evaluation checks each diagnosis.

29 of 30 diagnoses were correct and supported by evidence across six injected faults.

Python, LangGraph, MCP, Kubernetes

https://github.com/Hassnain2003/kube-triage

/projects/kube-triage/replay

### OpenAI-compatible LLM gateway

Open source

A FastAPI gateway that limits traffic per API key, streams model responses and cancels work when clients disconnect.

22 tests with 88.85% coverage. GitHub Actions checks Docker builds, infrastructure definitions and a local Kubernetes deployment.

All 8,393 overload rejections returned HTTP 503 with Retry-After. The queue stayed within four requests.

FastAPI, SSE, Prometheus, Grafana, k6

https://github.com/Hassnain2003/openai-llm-gateway

### Algorithmic trading engine

Demo

Shared execution logic for demo trading and replay, with centralized risk checks and walk-forward evaluation.

Demo only.

Risk management, Replay

https://github.com/Hassnain2003/trading-engine

### D&Z Cartique

Live

A storefront with stock checks, cash-on-delivery checkout and real-time order tracking.

Live storefront.

React, Firebase

https://dz-cartique.web.app

https://github.com/Hassnain2003/E-commerce-Website-live

### QLSS

Open source

An appointment app for Bahria University with live queue positions, wait estimates and café seat booking.

Token-based booking with role-specific staff views.

Flutter, Firestore

https://github.com/Hassnain2003/QLSS

## Experience

### Codroon

Full-Stack Developer Intern · Aug – Oct 2025 · Remote

Built authentication and role-based access endpoints with Node.js and PostgreSQL.

Translated Figma designs into React interfaces and integrated REST APIs across 10+ modules.

### Delta Plus

Software Developer · Contract · Feb – May 2025 · Rawalpindi

Digitized paper workflows across 12 departments in three weeks using Firebase, Firestore and Cloud Functions.

Delta Plus reported a 70% reduction in document retrieval time after rollout.

## Skills

AI systems — LangGraph, LangChain, MCP, Groq, LLM evaluation

Backend — Python, FastAPI, Node.js, REST, WebSockets, SSE

Infrastructure — Docker, Kubernetes, Helm, Terraform, GitHub Actions

Data & observability — PostgreSQL, Redis, Firestore, Prometheus, Grafana

## Leadership

YOTA · Competitive programming coordinator · 2024–2025

Google Developer Student Club · Core team · 2023–2024
