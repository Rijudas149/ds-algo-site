# AlgoAtlas

**Complete Data Structures, Algorithms & Competitive Programming Patterns Encyclopedia**

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://ds-algo-site.vercel.app)

A fully client-side reference and study app for data structures, algorithms and
competitive programming patterns — browsable topics, dual-language code
(**C++17 · Python 3**), pseudocode, worked examples with a step-by-step dry-run
stepper, and CP practice problems.

**▶ Live:** [ds-algo-site.vercel.app](https://ds-algo-site.vercel.app)

## Features

- **🧭 Constraint Advisor** — pick an input-size tier and it tells you the max
  feasible complexity, an ops budget, and links to the right topics
- **▶️ Dry-Run Stepper** — worked examples play step-by-step (play / pause /
  step / reset, 1.6 s autoplay)
- **🔍 Global search** (Ctrl+K / Cmd+K) across all 46 topics + 138 problems
- **🔖 Bookmarks** · **✅ topics marked complete** · **✅ problems solved** ·
  **📝 per-topic notes**
- **💾 Progress backup** — export / import / reset as JSON, via the progress menu
- **🌓 Dark / light** theme (defaults to dark), hash-based URLs for shareable links
- **✍️ Hand-rolled syntax highlighter** (no Prism/highlight.js dependency)
- **📱 Responsive** — collapsible sidebar, live clock in the navbar

## Content

| Category | Topics | Content |
|----------|-------:|---------|
| DS & Algorithms (6 categories) | 26 | snippets · pseudocode · deep dives |
| CP Patterns (5 categories) | 20 | + worked walkthroughs & walkthrough code |
| CP practice problems (Codeforces · AtCoder · CodeChef) | — | **138** |
| Code snippets (C++17 + Python 3) | — | **86** |
| Deep-dive articles | 46 | with worked examples |

## Tech stack

React 19 · TypeScript 7 (strict) · Vite 8 (rolldown) · Tailwind CSS 4 · lucide-react · Inter + JetBrains Mono

No router — hash-based navigation with back/forward support. All state lives in
`localStorage` (`algoatlas_progress_v1` / `algoatlas_theme_v1`). No backend.

## Getting started

```bash
git clone https://github.com/Rijudas149/ds-algo-site.git
cd ds-algo-site
npm install
npm run dev        # http://localhost:5173
