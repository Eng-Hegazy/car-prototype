# REBH | رِبح

**Vehicle Dealership & Import Operations Management Platform**

REBH (رِبح) is a financial and operational management system built for automotive dealerships, vehicle traders, and car importers operating in Arabic (RTL) markets with Egyptian Pound (EGP) accounting.

It replaces fragmented spreadsheets, disconnected notebooks, and manual profit calculations with a unified system that tracks every vehicle from purchase and customs clearance through preparation, reservation, sale, installment collection, and net capital reporting. Dealership owners gain real-time visibility into cash liquidity, supplier balances, customer receivables, and inventory capital turnover.

> **Important Distinction:** This repository hosts the **public interactive frontend demo** of REBH. The complete commercial REBH product is an offline-first Windows desktop application (Electron + Node.js + SQLite) with a full accounting engine, role-based access control, and local backup/recovery.

---

## Live Demo

**[Open Live Interactive Demo](https://car-prototype-mu.vercel.app)**

This live deployment is an interactive frontend prototype running entirely on in-memory mock data in the browser. It demonstrates the core user interface, Arabic RTL workflows, and interactive calculators of REBH, rather than the complete commercial desktop system.

---

## Quick Start

**Prerequisites:** Node.js (v20+ recommended; Node 24 used in CI) and npm.

Clone the repository, install dependencies, and start the local development server in one command:

```bash
npm install && npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

---

## Tests & CI

[![CI](https://github.com/Eng-Hegazy/car-prototype/actions/workflows/ci.yml/badge.svg)](https://github.com/Eng-Hegazy/car-prototype/actions/workflows/ci.yml)

- **Build & Typecheck Command:** `npm run build` (runs `tsc -b && vite build`)
- **Lint Command:** `npm run lint` (runs `oxlint`)
- **Automated Test Suite:** Not included in this public frontend demo (`package.json` in this demo repository contains `dev`, `build`, `lint`, and `preview` scripts only). The complete commercial desktop product maintains a separate Vitest suite (`vitest run`) covering backend accounting, RBAC, backup/restore, and Telegram bot logic.

**What the CI workflow verifies (`.github/workflows/ci.yml`):**
On every push and pull request to `main`, GitHub Actions runs on `ubuntu-latest` with Node.js 24 to execute:
1. `npm ci` — deterministic dependency installation.
2. `npm run lint` — static linting via `oxlint`.
3. `npm run build` — TypeScript compilation (`tsc -b`) and Vite production bundling (`vite build`).

---

## Complete Product Capabilities vs. Public Demo

The table below distinguishes what you can interact with in **this public demo** from what is implemented in **the complete commercial REBH desktop system** (v2.1.0):

| Category | Capability | Public Demo | Complete REBH Product |
|---|---|---|---|
| **Vehicle Inventory & Lifecycle** | Vehicle catalog, status filtering (`في الطريق`, `في الجمرك`, `جاهزة للبيع`, `محجوزة`, `مباعة`), 4-step purchase wizard | Available (in-memory mock state) | Implemented & verified |
| **Vehicle Costs & Profit** | Purchase price, customs, shipping, prep costs, live Smart Sale Calculator (`الحاسبة الذكية`) | Available (client-side calculation) | Implemented & verified (non-mutating preview + atomic sale commit) |
| **Vehicle Timeline & Media** | Multi-photo gallery, primary photo, binary magic-byte validation, unified lifecycle timeline | Not in demo | Implemented & verified |
| **Technical Inspections** | 12-point Arabic RTL inspection report, locked approved reports, repair cost linkage | Not in demo | Implemented & verified |
| **QR Codes & Mobile Upload** | Permanent `qr_token` per vehicle, RTL label & batch printing, mobile QR photo upload, redacted public QR view | Not in demo | Implemented & verified |
| **Sales & Purchases** | Cash, partial/deferred sales, reservations & deposits, trade-ins, broker commissions, reversals | Partial (cash sale & purchase wizard in demo) | Implemented & verified |
| **Installments & Collection** | Contract-specific delivery conditions, FIFO allocation preview, rescheduling, reversals | Not in demo | Implemented & verified |
| **Financial Management** | Net working capital equation (`فلوسي فين النهارده؟`), general expenses, multi-cashbox, bank accounts, checks, double-entry journal & trial balance | Partial (net worth banner, quick cash actions, expenses ledger in demo) | Implemented & verified |
| **Customers & Suppliers** | Supplier profiles, running-balance statement, payments, customer CRM, leads, phone normalization | Partial (suppliers & statement in demo) | Implemented & verified |
| **Analytics & Reporting** | Capital turnover (`سرعة دوران الفلوس`), period KPIs, customer acquisition source & CAC analytics, Business Health Check | Partial (turnover chart & period KPIs in demo) | Implemented & verified |
| **Security & Access Control** | Guest Mode (`وضع الضيف`) numeric masking, salted `scrypt` auth, endpoint RBAC (`requirePerm`), super-admin account protection | Partial (UI Guest Mode toggle in demo) | Implemented & verified |
| **Backup & Recovery** | `VACUUM INTO` consistent `.db` snapshots, SHA-256 verification, pre-restore safety backup, attachments archive | Simulated UI action in demo | Implemented & verified |
| **Telegram Integration** | Interactive bot simulator with 5 Arabic quick-reply queries & instant alerts | Simulated UI modal in demo | Implemented; live `api.telegram.org` delivery requires real bot token (verified with mocked transport) |
| **Desktop Packaging & Updates** | Windows NSIS & portable `.exe`, SHA-256/Ed25519 update staging | Not in demo | Update staging implemented; clean Windows VM install, Win32 native dialogs, and live silent update execution remain unverified/incomplete |
| **Commercial Licensing** | Offline license validation / license server | Not in demo | Not implemented / UNVERIFIED |

---

## Technology Stack

### Public Demo Stack (This Repository)
- **UI Framework:** React 19 (`react`, `react-dom`)
- **Language:** TypeScript (`~7.0.2`)
- **Build Tool:** Vite (`^8.4.0`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`)
- **Icons:** `lucide-react`
- **Linting:** `oxlint`
- **State:** React Context (`RebhContext`) with local in-memory mock data (no backend or database)

### Complete Commercial REBH Desktop Architecture (Reference)
- **Desktop Shell:** Electron (Main + sandboxed Preload with IPC origin verification)
- **Backend Runtime:** Node.js 24 (`node:http` local API bound to `127.0.0.1`)
- **Database:** SQLite via Node.js built-in `node:sqlite` (`DatabaseSync`) with WAL mode, foreign keys enforced, and versioned SQL migrations
- **Frontend:** React 19 + TypeScript + Tailwind CSS v4 + Vite

---

## Engineering Decisions & Philosophy

The complete REBH system was designed around strict financial reliability and offline-first dealership operations:

### 1. Explicit Business Logic Over AI-Driven Calculations
- **What was decided:** All profit margins, remaining supplier balances, installment FIFO allocations, partner share snapshots, and net capital equations are computed by deterministic TypeScript accounting functions (`backend/services/accounting.ts`), never by generative AI.
- **Why:** Dealership accounting requires exact, reproducible arithmetic.
- **Problem prevented:** Eliminates hallucinated figures, rounding drift, and non-reproducible ledger totals.

### 2. Atomic Financial Transactions & Immutable Ledger
- **What was decided:** Every financial mutation runs inside a single SQLite `BEGIN IMMEDIATE ... COMMIT / ROLLBACK` transaction. Financial records are never hard-deleted; cancellations and corrections append reversal entries (`reversal_of_id`, `reversal_reason`).
- **Why:** Partial writes during power loss or mid-operation errors corrupt cashbox and supplier balances.
- **Problem prevented:** Prevents orphan payments, negative drift, and untraceable deletions in audit trails.

### 3. Historical Snapshot Isolation
- **What was decided:** Transactions store point-in-time snapshots of exchange rates and partner profit-sharing percentages, and disabling optional modules in Settings never deletes historical records.
- **Why:** Dealerships frequently change partner terms, exchange rates, or active features over time.
- **Problem prevented:** Prevents retroactive recalculation and corruption of closed historical deals.

### 4. Local-First Desktop Architecture & External Data Directory
- **What was decided:** Production Windows builds store the SQLite database, backups, and uploaded vehicle attachments outside the application installation directory (`%APPDATA%\rebh-app\rebh-data\`), paired with automated schema migrations on startup.
- **Why:** Reinstalling or upgrading a Windows desktop app must never risk dealership financial records.
- **Problem prevented:** Prevents data loss during application upgrades or uninstall/reinstall cycles.

### 5. Defense-in-Depth Access Control & Guest Privacy
- **What was decided:** Role-based permissions are enforced at every backend HTTP route (no implicit bypasses), Electron IPC handlers verify `event.senderFrame?.url` with `sandbox: true`, public QR endpoints redact all purchase costs/profits/suppliers, and Guest Mode (`وضع الضيف`) masks sensitive financial figures across UI and API responses.
- **Why:** Dealership showrooms have sales staff, guests, and owners sharing screens or devices.
- **Problem prevented:** Prevents unauthorized cost/profit disclosure to customers or privilege escalation across staff accounts.

### 6. Crash-Safe Backups & Offline Queueing
- **What was decided:** Backups use SQLite `VACUUM INTO` for WAL-consistent snapshots with SHA-256 verification and automatic `pre_restore` safety backups before any restore. Scheduled Telegram alerts queue locally when offline and retry when connectivity returns.
- **Why:** Showrooms often operate with unstable internet connections or unexpected power interruptions.
- **Problem prevented:** Prevents corrupt half-written backup files and lost operational notifications.

---

## Architecture & Quality Overview

- **High-Level Architecture:** The public demo is a self-contained single-page React application (`src/pages/`, `src/components/`, `src/context/RebhContext.tsx`). The complete REBH product extends this UI into a Modular Monolith with Electron + local `node:http` API + `node:sqlite`.
- **Testing Strategy:** This demo validates code quality via `oxlint` and `tsc -b && vite build`. The complete REBH product separates unit, financial reconciliation, RBAC security red-team, backup/restore, and lifecycle E2E tests under Vitest.
- **Known Limitations:**
  - **Public Demo Scope:** Data in this demo resets on page reload; there is no persistent database, user authentication backend, or live Telegram Bot API connection.
  - **Complete Desktop Product Gaps:** Live `api.telegram.org` delivery requires a user-supplied bot token; Windows WinRT OCR requires runtime Windows execution; clean Windows 10/11 VM installation, interactive Win32 native Save/Open dialog click-through, live silent NSIS updater rollback, and Authenticode code signing remain unverified/incomplete in the commercial release baseline.

---

## Disclaimer

All vehicle records, supplier names, phone numbers, chassis numbers, and financial figures in this public demo are fictional sample data created strictly for demonstration purposes.
