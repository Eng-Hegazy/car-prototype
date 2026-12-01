# REBH | رِبح

**Vehicle Dealership & Import Operations Management ERP**

REBH is a commercial vehicle dealership management ERP built for automotive showrooms, vehicle traders, and car importers. This public repository showcases the interactive frontend demo and product overview; the complete commercial desktop application is distributed separately.

---

## 1. Problem & Target Audience

### The Problem
Automotive dealerships and import traders frequently manage operations across fragmented spreadsheets, paper ledgers, and disconnected messaging threads. This causes:

- **Unclear true vehicle cost:** Purchase prices, customs duties, shipping, and workshop preparation expenses are tracked separately from the vehicle record, obscuring real margins.
- **Disconnected financial ledgers:** Partial supplier payments, customer deposits, checks, and installment schedules are hard to reconcile against cashboxes.
- **Limited capital visibility:** Owners lack an immediate view of cash on hand, capital tied up in inventory, supplier payables, and which models sell fastest.

### Target Audience
- **Independent and multi-branch car dealerships** managing local and imported vehicle inventory.
- **Vehicle traders and importers** tracking vehicles from transit and customs clearance through preparation and sale.
- **Showroom owners and operations managers** requiring Arabic (RTL) workflows and Egyptian Pound (EGP) accounting with screen-sharing privacy controls.

---

## 2. Live Demo

**[Open Live Interactive Demo](https://car-prototype-mu.vercel.app)**

> This live deployment is an **interactive frontend prototype** running on in-memory sample data in the browser. It demonstrates the user interface and core workflows of REBH and does **not** represent the complete commercial desktop ERP.

---

## 3. Product Overview

REBH centralizes the full dealership lifecycle into one Arabic (RTL) interface—connecting vehicle acquisition, landed cost tracking, sales margin calculation, supplier and customer ledgers, capital turnover analytics, and executive notifications.

- **PUBLIC DEMO:** An interactive frontend demonstration with the functionality actually implemented in this repository using synthetic in-memory sample data.
- **FULL COMMERCIAL PRODUCT:** A separate commercial Windows desktop ERP product (Electron, Node.js, TypeScript, SQLite, Vite) with full double-entry accounting, role-based access control, local backups, and additional modules not included in this public demo.

---

## 4. Key Verified Features

The matrix below distinguishes capabilities verified in the **complete commercial REBH desktop product** from what is available in **this public demo**:

| Feature | Commercial Product | Public Demo | Evidence | Status |
|---|---|---|---|---|
| **Vehicle inventory** | Full catalog, status lifecycle, cost aggregation | Interactive catalog, status filter tabs, 4-step add wizard | Commercial ERP codebase & test suite; live demo UI | `VERIFIED` |
| **Vehicle profiles** | Full specs, purchase/cost breakdown, profit calculator | Vehicle profile + live Smart Sale Calculator | Commercial ERP codebase & test suite; live demo UI | `VERIFIED` |
| **Technical inspection reports** | 12-point RTL inspection report, approval locking, cost linkage | Not included | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **Car photos** | Multi-photo gallery, binary validation, atomic replacement | Stylized SVG vehicle illustrations | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **Vehicle timeline** | Unified read-only lifecycle & cost event timeline | Not included | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **Purchase and sales** | Cash, deferred, reservations/deposits, trade-ins, commissions, reversals | Purchase wizard & cash sale confirmation in memory | Commercial ERP codebase & test suite; partial in demo | `VERIFIED` |
| **Customers and suppliers** | Customer CRM/leads + supplier profiles, running-balance ledger, settlements | Supplier switcher, add supplier, payment recording, ledger | Commercial ERP codebase & test suite; partial in demo | `VERIFIED` |
| **Payments** | Supplier payments, customer collections, checks, installments | Supplier payments & quick collect/pay modals | Commercial ERP codebase & test suite; partial in demo | `VERIFIED` |
| **Cashboxes** | Multi-cashbox, bank accounts, transfers, daily closings, trial balance | Single net cash balance KPI in memory | Commercial ERP codebase & test suite; partial in demo | `VERIFIED` |
| **Financial reports** | Net working capital, turnover, partner/cashbox/overdue-transfer reports | Net capital banner, period KPIs, turnover bar chart | Commercial ERP codebase & test suite; partial in demo | `VERIFIED` |
| **Expenses and maintenance** | General vs. vehicle-specific costs, recurring expenses | General expenses ledger & add-expense modal | Commercial ERP codebase & test suite; partial in demo | `VERIFIED` |
| **Sales-source analytics** | Conversion & profit analytics by acquisition channel | Not included | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **Customer-source analytics** | Lead-to-sale source attribution, campaign cost, CAC | Not included | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **QR codes** | Permanent per-vehicle QR labels, batch print, redacted public view | Not included | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **Business Health Check** | Automated inventory, liability, sales & data-integrity diagnostics | Not included | Commercial ERP codebase & test suite | `NOT AVAILABLE IN DEMO` |
| **Backup and restore** | Consistent local snapshots, integrity verification, pre-restore safety copy | Simulated UI button with toast feedback | Commercial ERP codebase & test suite | `PARTIALLY VERIFIED` |
| **Update management** | Signed package verification & staging | Not included | Commercial staging verified; live installer rollback unexecuted in test env | `PARTIALLY VERIFIED` |
| **Telegram management bot** | Local polling bot, 5 Arabic quick queries, scheduled summaries & alerts | Interactive mobile chat simulator modal | Commercial bot verified with mocked HTTP; live API requires real token | `PARTIALLY VERIFIED` |

---

## 5. Screenshots

All implemented demo screens can be explored interactively at **[https://car-prototype-mu.vercel.app](https://car-prototype-mu.vercel.app)**, including:

- Main Dashboard (`الرئيسية`) with Guest Mode (`وضع الضيف`) numeric masking
- Cars Inventory (`قائمة السيارات`) and 4-Step Add Vehicle Wizard
- Vehicle Profile & Smart Sale Calculator (`الحاسبة الذكية`)
- Supplier Statement (`ملف المورد وكشف الحساب`)
- Reports & Capital Turnover Analytics (`التقارير والتحليلات الذكية`)
- System Settings & Interactive Telegram Bot Simulator (`بوت تليجرام`)

---

## 6. Demo Limitations

This public demo intentionally excludes backend persistence, authentication, and commercial desktop modules:

- **In-memory state only:** Additions, sales, payments, and expenses reset on page reload.
- **Simulated integrations:** Backup/restore actions and the Telegram bot modal use local mock responses rather than live external services or persistent database snapshots.
- **Commercial modules excluded:** Installments, multi-cashbox accounting, technical inspections, vehicle photo uploads, QR labeling, CRM/leads, Business Health Check, and role-based access control are not active in the browser demo.

See [DEMO_LIMITATIONS.md](./DEMO_LIMITATIONS.md) for the complete breakdown.

---

## 7. How to Run the Demo

**Prerequisites:** Node.js (v20+ recommended) and npm.

Install dependencies and start the Vite development server:

```bash
npm install && npm run dev
```

Open the local URL displayed in the terminal (typically `http://localhost:5173`).

---

## 8. Test & Build Evidence

[![CI](https://github.com/Eng-Hegazy/car-prototype/actions/workflows/ci.yml/badge.svg)](https://github.com/Eng-Hegazy/car-prototype/actions/workflows/ci.yml)

- **Automated Test Suite:** No automated unit or integration test suite is currently configured in this public demo repository (`package.json` includes `dev`, `build`, `lint`, and `preview` scripts only).
- **Linting:** `npm run lint` (runs `oxlint`).
- **Typecheck & Build:** `npm run build` (runs `tsc -b && vite build`).
- **GitHub Actions CI:** [`.github/workflows/ci.yml`](./.github/workflows/ci.yml) runs `npm ci`, `npm run lint`, and `npm run build` on every push and pull request to `main`.

> The complete commercial REBH desktop product maintains its own separate automated test suite covering accounting invariants, security permissions, backup/restore, and end-to-end workflows.

---

## 9. High-Level Architecture

- **Public Demo (This Repository):** A client-side single-page application built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Lucide React**, and **Vite**, using React Context for ephemeral in-memory state.
- **Complete Commercial Product (Distributed Separately):** An offline-first Windows desktop application built on **Electron**, **Node.js**, **TypeScript**, **SQLite**, and **Vite**, separating presentation, local desktop hosting, deterministic accounting services, and relational persistence.

---

## 10. Engineering Decisions & Why

1. **Deterministic Business Logic Over AI Calculations:** All profit margins, supplier balances, and capital equations are computed with explicit deterministic code rather than AI models, preventing rounding drift or non-reproducible financial figures.
2. **Controlled Transactions & Non-Destructive Corrections:** Financial operations in the commercial product use controlled database transactions to maintain consistency across related records, and corrections are recorded as auditable reversal entries rather than hard deletes.
3. **Historical Snapshot Isolation:** Commercial transactions snapshot applicable rates and partner terms at execution time so later configuration changes never retroactively alter closed deals.
4. **Offline-First Local Data Ownership:** The commercial desktop edition stores dealership records locally outside the application installation directory, ensuring upgrades do not overwrite operational data and core workflows remain available without internet access.
5. **Screen-Sharing Privacy (Guest Mode):** Dealership staff frequently show inventory screens to walk-in buyers; **Guest Mode (`وضع الضيف`)** masks sensitive purchase costs, margins, and cash balances across the interface.

---

## 11. Security & Privacy

- All data in this public demo is synthetic placeholder data.
- Production source maps are disabled by default in the Vite build configuration.
- For vulnerability reporting and demo data boundaries, see [SECURITY.md](./SECURITY.md) and [SECURITY_AND_PRIVACY.md](./SECURITY_AND_PRIVACY.md).

---

## 12. Commercial Product Information

REBH is a commercial vehicle dealership management ERP. This public repository provides a frontend demonstration and product overview only. The complete Windows desktop ERP, backend accounting engine, database migrations, and deployment tooling are proprietary and distributed separately.

---

## 13. Ownership & Contact

- **Rights & Usage:** See [OWNERSHIP_AND_USAGE.md](./OWNERSHIP_AND_USAGE.md) for intellectual property terms and demo usage boundaries.
- **GitHub Maintainer:** [@Eng-Hegazy](https://github.com/Eng-Hegazy)
