---
type: resume
name: Smil Raj Thakur
preferred_name: Link
title: Fullstack Engineer (Microfrontends, AI-native products)
location: India
experience_years: ~2.5
education: B.E. Information and Communication Technology, Adani Institute of Infrastructure Engineering (CGPA 9.10/10, 2024)
source: smil_thakur_03_aug2026.pdf
source_date: 2026-08-03
---

# Smil Raj Thakur

## Contact

- Phone: +91-748-708-1401
- Email: smil.raj.thakur@gmail.com
- LinkedIn: https://linkedin.com/in/smil-raj-thakur
- GitHub: https://github.com/smil-thakur
- Portfolio: https://smil-thakur.github.io/Portfolio/

## Summary

Fullstack engineer specializing in microfrontend architecture and AI-native product development. Ships production Angular/React systems and Go/Python backend services, and builds agentic, multi-agent LLM apps end to end, from API design to deployment on GCP.

## Skills

| Area | Skills |
|---|---|
| Frontend | Angular, React.js, TypeScript, Microfrontends (Module Federation) |
| Backend | Python, FastAPI, Go, REST APIs |
| Cloud / DevOps | AWS (Bedrock, EC2, S3), Google Cloud Run, Docker, CI/CD |
| AI | Gemini API, Claude API, RAG, Agentic Frameworks, LLM Orchestration |
| Languages (strong) | C++, TypeScript, Python, SQL |
| Languages (working familiarity) | Go, Rust, Java |

## Experience

### Software Engineer, Zeus Learning
- Location: Mumbai, Maharashtra
- Dates: Jan 2024 to Present (as of Aug 2026)
- Stack: Angular, React, Module Federation, TypeScript, AWS S3, Sass

Highlights:
- **Assessment Evaluation MFE**: Architected an Angular microfrontend (Module Federation) for a national K-8 science platform serving 1,000+ educators across US school districts. Owned the exit-card flow end to end: authoring, attempt, evaluation.
- **Question bank MFE**: Designed a scalable React MFE for a teacher certification platform with 90,000+ educators across 3,100+ districts. Shipped 5+ reusable components across 2 federated MFEs for authoring and configurable random previews.
- **Mastery Path (adaptive testing)**: Built a 2-MFE adaptive testing flow that routes students to follow-up assessments based on prior score. Designed backend scoring thresholds, branching logic and edge cases (partial attempts, retakes, tie-breaks).
- **Secure media delivery**: Implemented S3 presigned-URL delivery to stream files and media to the browser inline, with no server-side download or local storage.
- **Framework migration**: Led an Angular 16 to 18 migration across a large codebase. Sass automation scripts cut upgrade effort by 10%.
- **Style leak fix**: Diagnosed a critical Angular Material SCSS style-encapsulation leak affecting the whole frontend team and built a containment fix that cut related rework by 70% (in dev man-days).

## Projects

### Snip
- Dates: Jul 2026 to Present
- Stack: React, TypeScript, Go, Firebase, Claude, Docker, Google Cloud Run, Cloud Build
- Links: [GitHub](https://github.com/smil-thakur/Snip) | [Live demo](https://smil-thakur.github.io/Snip)
- Full-stack social platform with rich-text posts, nested comments, follow graphs and full-text search, deployed on Cloud Run via Docker + Cloud Build CI/CD.
- Used an AI-paired workflow with Claude plus Playwright browser verification to catch real production bugs (serialization mismatch, re-render regression, race-condition navigation bug).

### Boardroom
- Dates: Apr 2026 to Present
- Stack: React, TypeScript, FastAPI, Gemini, Groq
- Links: [GitHub](https://github.com/smil-thakur/Boardroom.frontend)
- Multi-agent AI debate platform: a Conductor agent orchestrates five executive personas (CEO, CFO, CMO, CTO, CPO) in real-time pitch simulations.
- Dual LLM routing: the Conductor reasons, the persona agents discuss.

### Socially
- Dates: Nov 2025 to Present
- Stack: Angular, Python, Gemini API, Firebase
- Links: [GitHub](https://github.com/smil-thakur/Socially)
- AI-first profile platform with a Gemini-powered agentic pipeline that auto-generates styled, publicly shareable LaTeX resumes, plus social link management and profile grids.
- Designed a custom JSON component schema (DSL) that constrains generation to a structured spec, cutting token usage and improving output accuracy vs free-form generation.

### AST-Chunking RAG
- Dates: Aug 2026
- Stack: Go, tree-sitter, Gemini
- Links: [GitHub](https://github.com/smil-thakur/AST-chunking-RAG)
- Structure-aware RAG proof of concept that chunks code by its Abstract Syntax Tree (tree-sitter) instead of line count, embeds with Gemini, retrieves by cosine similarity and generates grounded answers. Adapts the core idea of the cAST paper into a working end-to-end pipeline.

## Honors and Awards

- **AU-IQM Hackathon, 1st Place (2022 and 2023)**: Won back to back in a 24-hour competition. Built a news aggregator (2022) and a P2P book trading app (2023).

## Education

### Adani Institute of Infrastructure Engineering
- Location: Ahmedabad, Gujarat
- Degree: B.E., Information and Communication Technology
- CGPA: 9.10 / 10
- Dates: May 2020 to Jun 2024

## Quick Facts (for AI parsing)

- Core strength: microfrontend architecture (Angular + React, Module Federation) at scale for EdTech platforms
- Growing focus: agentic and multi-agent LLM apps, RAG, LLM orchestration
- Backend: Go, Python (FastAPI)
- Cloud: GCP (Cloud Run, Cloud Build), AWS (S3, EC2, Bedrock)
- Scale numbers: 1,000+ educators (K-8 platform); 90,000+ educators across 3,100+ districts (certification platform)
- Impact numbers: 70% less rework (style leak fix); 10% less upgrade effort (Angular migration)
