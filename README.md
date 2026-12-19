# CAMPUS-SMARTFLOW
### Intelligent Campus Crowd & Queue Management System

Web-based decision-support and crowd-monitoring application implementing the **Introduction to Problem Solving (25ESCS01) — Unit V CA3 Mini-Project** at **JAIN (Deemed-to-be University), Faculty of Engineering and Technology**.

## Problem Scope

During morning (**8:30–9:30 AM**) and post-lunch (**1:00–2:00 PM**) peak hours, uncoordinated arrival surges create cascading queues and delays across three campus checkpoints:
1. **Main / Mojo Campus Gate**
2. **Internal Shuttle / Transit Stop**
3. **Academic Block Lift Lobby**

> **Note on Telemetry:** All live dashboards and charts operate on **simulated campus telemetry** and manual administrator inputs persisted in browser `localStorage` (no live hardware sensors are attached).

## Key Features

- **Overview Dashboard**: Live KPI cards, `GREEN – NORMAL` / `YELLOW – MODERATE QUEUE` / `RED – SEVERE CONGESTION` indicators, cascading queue charts, peak-hour statistics, and algorithm-generated advisories.
- **Gate Management Module**: Manual 5-minute arrival rate, queue, clearance capacity, and threshold inputs with live Refined Approach A prediction and historical chart.
- **Shuttle Management Module**: Fleet occupancy indicators, bunching/overcrowding alerts, headway controls, and morning vs. post-lunch demand analysis.
- **Lift Management Module**: Active lift controls, floor-wise demand breakdown, and staircase alternative advisories for Floors 1–3.
- **Approach A vs. Approach B Comparison**: Side-by-side live playground comparing **Refined Approach A** (recommended) against **Approach B** (`RAMP_UP_THROUGHPUT` / `EASE_TO_BASELINE` / `HOLD_CURRENT`, rejected).
- **AI Evaluation, Refinement & Test Suite**: Five-Question AI Evaluation, before-and-after refinement simulator (negative arrival/queue and zero-capacity clamping), all 4 Section 6 handbook test cases, and a custom test runner.
- **Analytics & Project Documentation**: Multi-period charts plus full Unit V handbook documentation (observations, convergence/divergence, known-unknown matrix, limitations, presentation plan, reflections).

## Project Team

1. **Paras**
2. **P. Goutham Kumar Reddy**
3. **P. Yashwanth**

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (Light/Dark theme)
- **Recharts** (interactive charts)
- **Lucide React** (icons)
- **Vitest** (unit testing)

## Running Locally

```bash
npm install
npm test
npm run dev
```

For production build:

```bash
npm run build
```
