# Barath R L — AI Engineer Interactive Portfolio

A production-quality interactive portfolio website for **Barath R L**, designed with the aesthetic and functionality of a **futuristic AI laboratory / digital workspace**.

Built strictly with verified technical skills, professional experience, and production architectures.

---

## 🌟 Key Features & Architectural Highlights

### 1. Cinematic Dust Particle Intro (`HeroCinematic.tsx`)
- High-performance Canvas text particle morphing sequence:
  1. Dark ambient screen.
  2. Small particles appear.
  3. Particles converge to form the word **`BARATH`**.
  4. Remains visible briefly before breaking apart into natural dust dispersion.
  5. Particles regroup to form **`AI ENGINEER`**.
  6. Smooth transition into the main digital workspace.
- Includes instantaneous **`Skip Intro`** option and **`Replay Intro`** trigger.
- Full respect for `prefers-reduced-motion`.

### 2. Subtle Interactive Particle Field (`ParticleBackground.tsx`)
- Fine ambient particle field with subtle neighbor connection lines.
- Gentle cursor reaction wake.
- Highly optimized with `requestAnimationFrame` and bounds checking.
- Reduced particle count on mobile screens.

### 3. Architecture Continuum & About Section (`AboutSection.tsx`)
- Headline: `I BUILD INTELLIGENT SYSTEMS.`
- Scroll-triggered typography revealing:
  - `AI AGENTS`
  - `LLM APPLICATIONS`
  - `RAG SYSTEMS`
  - `DOCUMENT INTELLIGENCE`
- Authentic professional summary and core areas without ungrounded embellishments.

### 4. Selected Work & Deep-Dive Modals (`ProjectsSection.tsx`, `ProjectModal.tsx`)
- **Project 01 — AI Document Intelligence Pipeline**:
  - Interactive pipeline: `PDF → Document Processing → Document Classification → LLM Extraction → Structured Markdown`
  - Deep-dive view with supported classification targets: *Invoice*, *Air Waybill*, *Packing List*
  - Schema preview and model integration details (*Mistral Large*, *GPT-OSS 120B*, *FastAPI*, *Python*).
- **Project 02 — AI Jewel Sales Advisor**:
  - Interactive pipeline: `SALES DATA → FASTAPI PIPELINE → QWEN 3.5 INFERENCE → RISK & INSIGHTS → CONVERSATIONAL UI`
  - Deep-dive into sales analytics, risk identification, and conversational dataset Q&A via Qwen 3.5 and Hugging Face Inference API.

### 5. Interactive Technology Constellation (`SkillsConstellation.tsx`)
- No arbitrary percentage bars.
- Central node: `AI ENGINEERING`
- Interconnected satellites: `Python`, `LangChain`, `LangGraph`, `RAG`, `LLMs`, `FastAPI`, `PostgreSQL`, `Vector Databases`, `LangSmith`.
- Interactive nodal inspector detailing what each technology represents in Barath's systems.
- Categorized skill matrix covering Programming, AI Frameworks, Models, Backend, Frontend, Databases, and Tools.

### 6. Cinematic Vertical Experience Timeline (`ExperienceTimeline.tsx`)
- `2026` → `AI ENGINEER INTERN` at **Opal Minds** (Trichy, Tamil Nadu).
- Precise verification of production responsibilities:
  - Agent workflows with LangChain & LangGraph
  - Tool creation and LLM integration
  - Model evaluation & prompt optimization
  - AI Document Intelligence solutions
  - FastAPI backend services

### 7. Interactive Terminal (`Terminal.tsx`)
- Interactive terminal simulator with automated typing sequences:
  - `whoami` → `BARATH R L`
  - `role` → `AI ENGINEER`
  - `location` → `Trichy, Tamil Nadu`
  - `stack` → `Python • LangChain • LangGraph • RAG • FastAPI • PostgreSQL • LLMs`
  - `status` → `BUILDING INTELLIGENT SYSTEMS...`
- Interactive quick-command trigger buttons.

### 8. Magnetic Contact Handshake (`ContactSection.tsx`)
- High-impact typography: `LET'S BUILD SOMETHING INTELLIGENT.`
- Magnetic hover micro-interaction on primary inquiry button.
- Clean contact links for Email (`barathrl.ai@gmail.com`), LinkedIn, and GitHub.

---

## 🛠️ Technology Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Graphics**: HTML5 2D Canvas Particle Engine
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm (v9+)

### Installation

```bash
# Clone or navigate to directory
cd portfolio

# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
