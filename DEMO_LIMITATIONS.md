# Demo Limitations

The public demo at **[https://car-prototype-mu.vercel.app](https://car-prototype-mu.vercel.app)** is an interactive frontend prototype intended for UI/UX walkthroughs. It differs from the complete commercial REBH desktop ERP in the following ways:

## 1. Ephemeral In-Memory State
- All additions, edits, sales, and payments are stored in browser memory only.
- Refreshing or closing the browser tab resets all data to the initial sample dataset.

## 2. No Backend, Database, or Authentication
- There is no SQLite/server database, login screen, or role-based access control (RBAC) enforcement.
- **Guest Mode (`وضع الضيف`)** is demonstrated as a client-side UI masking toggle.

## 3. Simulated External Integrations
- **Telegram Bot Simulator:** Displays a local interactive chat modal that queries in-memory demo state rather than connecting to `api.telegram.org`.
- **Backup & Restore / PDF Export / WhatsApp Summary:** Trigger UI notifications or browser print dialogs rather than generating encrypted/verified `.db` archives or sending external messages.

## 4. Commercial Modules Excluded from the Demo
The following modules exist in the commercial REBH desktop product (or are partially represented) and are not included in this public demo:
- 12-point vehicle technical inspection reports & repair cost linkage
- Vehicle photo galleries with binary validation & mobile QR upload
- Permanent per-vehicle QR labels & batch printing
- Unified vehicle lifecycle timeline
- Customer CRM, leads, and customer-source / sales-source CAC analytics
- Installment contracts, FIFO allocation, and check clearing workflows
- Multi-cashbox / double-entry accounting & Business Health Check diagnostics
- Windows desktop packaging and signed update staging
