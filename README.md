<p align="center">
  <img alt="Property Management: leases, rent, maintenance and owner accounting" src=".github/assets/hero.png">
</p>

<h3 align="center">Property Management</h3>

<p align="center">
  Open-source property management: leases, rent, maintenance and owner accounting.
  <br/>
  An open alternative to <b>AppFolio</b>, <b>Buildium</b> and <b>DoorLoop</b>.
</p>

<p align="center">
  <a href="#whats-in-it">Features</a> ·
  <a href="#install-it-in-your-own-workspace">Install</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#local-development">Development</a> ·
  <a href="BRIEF.md">Build brief</a>
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-0f1513"></a>
  <a href="https://github.com/zite/property-management/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/zite/property-management?color=12a594"></a>
  <a href="https://www.npmjs.com/package/zitejs"><img alt="Built on Zite" src="https://img.shields.io/badge/built%20on-Zite-b5651d"></a>
</p>

---

## What this is

Property management for residential portfolios: leasing, residents, maintenance,
trust-style accounting, owner reporting, and a portal for everyone outside the
office.

This is a **Zite solution**, meaning a workspace you install into your own
[Zite](https://zite.com) account and then edit. Zite provides the Postgres
database, the server runtime, auth and hosting. Everything above that is the
~96,000 lines of TypeScript in this repository.

Two apps and three automations share one database:

| App | Directory | Who uses it | Access |
| --- | --- | --- | --- |
| **Property Management** | `apps/property-management` | The office: admins, property managers, leasing agents, maintenance, accountants | Internal (organization members) |
| **Resident Portal** | `apps/resident-portal` | Residents, applicants, owners and vendors, one sign-in whichever roles their email has | External (public, with sign-in) |

A new install starts empty, apart from a default chart of accounts and the email
templates. To look around first, an admin can load a sample company from the bottom
of **Settings → Organization**: Cedar & Main Property Management, with 6 properties,
35 units and 8 months of books, so every screen has something in it. The admin who
loads it is linked in as a resident, an owner and a vendor contact so each portal
area has something to show. **Settings → Demo data** removes all of it again.

<p align="center">
  <img alt="The office dashboard: occupancy, rent collected, past due, work orders and leases ending" src=".github/assets/home.png">
</p>

---

## What's in it

### For the office (Property Management)

- **Home.** A role-aware morning view: occupancy, rent collected against billed, past due,
  open work and vacancies; a "needs attention" list (emergencies and overdue work,
  applications waiting, leases ending without a renewal decision, move-ins and move-outs,
  delinquent leases, bills due, owner approvals, unread messages); collections by day,
  expirations by month and recent activity.
- **Inbox and tasks.** Notifications with read, archive and snooze. Tasks with due dates,
  priorities, assignees and links to any record; the daily automation
  (`automations/run-daily-automation`, 6am Mountain time) opens renewal, move-out and
  insurance tasks on its own.
- **Work orders.** A keyboard-first list, board and table (J/K, X to select, Space to peek,
  S/P/A/V/D to change a property) with filters, grouping, bulk edits, saved views and CSV.
  Detail pages carry photos, entry permission, the resident and vendor conversation,
  internal notes with @mentions, owner approval for estimates over a limit, the vendor's
  bill and chargebacks to the resident. AI suggests a title, category and priority from a
  description when enabled; keyword rules do it otherwise.
- **Vendors, inspections and recurring maintenance.** Vendor compliance (insurance
  certificates, W-9, 1099 prep), spend and portal access. Inspections built for a phone
  walkthrough: condition per item, notes, photos, work orders from flagged items, a
  move-out comparison against the move-in and a PDF report shared with the resident.
  Preventive maintenance schedules generate work orders ahead of their due dates, in
  the same daily run.
- **Leasing.** Applications through screening (identity, income, employment, rental
  history, credit, background) to an approve or deny decision with neutral, compliant
  emails; leads with replies, showings and application links; listings with photos,
  AI-written descriptions and a public page; a vacancies view of what needs renting.
- **Leases and residents.** New leases from a unit or an approved application, e-signature
  or a recorded paper signature, activation that posts the deposit and prorated first
  month, recurring charges (rent, pet rent, parking, utilities), renewals that extend the
  same lease at the new rent from the right month, notice, move-out checklists and a
  deposit settlement that posts deductions, applies the deposit, refunds the rest and
  sends the resident a statement.
- **Accounting.** Double-entry books kept per property. Receivables aging, payments,
  charges, credits, late notices and bulk bill-backs; payables with bills split across
  properties and one payment per vendor; bank registers, transfers, expenses and
  reconciliation; owner contributions, distribution runs and management fee runs; every
  transaction with its journal lines; journal entries and the chart of accounts. Voids
  never delete, the entry stays on the record with who and why.
- **Portfolio.** Properties with occupancy, rent, cash, deposits and what's available to
  distribute; units with readiness and market rent; owners with cash-basis statements,
  transactions, documents and messages.
- **Messages and announcements.** One conversation per resident, owner, vendor, applicant
  and work order, shared with the portal; templates with merge tags; announcements to
  properties, units, owners or vendors, sent now or scheduled, with delivery tracking.
  Scheduled announcements go out through `automations/send-scheduled-announcements`,
  which runs every 15 minutes and also finishes any send that stopped part-way.
- **Reports.** Rent roll, delinquency and aging, income statement (cash or accrual, by
  month or property), balance sheet, cash flow, trial balance, general ledger, owner
  statement, deposits held, payments, vacancy, lease expirations, leasing funnel, work
  orders, vendor spend and 1099, occupancy, each with shareable parameters, CSV, print
  and PDF.
- **Settings.** Organization and brand, rent and late-fee policy (with a worked example),
  leasing policy and the lease template, maintenance and owner approval limits, portal
  text, team and roles, email templates with test sends, the daily automation (and run
  now), integrations, and loading or removing the sample data.
- **Everywhere:** ⌘K command menu and search, `C` for a new work order, `⇧P` to receive a
  payment, G-then-letter navigation, `?` for every shortcut, optimistic edits, light and
  dark themes, and layouts that work on a phone.

### For everyone else (Resident Portal)

- **Applicants** browse homes for rent, send an inquiry, apply in steps with autosave,
  pay the application fee (when Stripe is connected), follow their application and message
  the office.
- **Residents** see what they owe and why, pay online (when Stripe is connected) or read
  the office's payment instructions, request maintenance with photos and follow it to
  completion, sign their lease, accept a renewal, give notice, review inspection reports,
  read building news and keep documents and messages in one place.
- **Owners** see each property's occupancy, rent roll, cash flow and maintenance, read
  monthly or year-to-date statements (PDF), approve or decline estimates over the
  approval limit, and message their manager.
- **Vendors** get their assigned work with access details, schedule and complete jobs,
  message the office, submit invoices and follow their bills and payments.

---

## Install it in your own workspace

**From the marketplace.** Start it from
[zite.com/marketplace/property-management](https://www.zite.com/marketplace/property-management).
It is the same code, and the listing has a read-only demo to look around first. An
agent connected to the Zite MCP can do the same with `use_solution` and the slug
`property-management`.

**From this repo, with an agent.** Zite apps are built by pointing a coding agent at
the platform over MCP, and installing one from GitHub works the same way.

**1. Connect the Zite MCP server to your agent.**

```bash
claude mcp add --transport http zite https://mcp.zite.com/mcp
```

(Cursor, VS Code and any other MCP client work the same way. See
[the Zite quickstart](https://developers.zite.com/quickstart).)

**2. Give it this prompt.**

> Install https://github.com/zite/property-management into a new Zite workspace.
>
> 1. `create_workspace` named "Property Management", then `create_sandbox` on it.
> 2. Read `zite.schema.json` from the repo and create all 30 tables with
>    `create_table`, passing each field's `definition` (`name`, `type`, `template`)
>    straight through. Do this before creating any app: `create_app` and `check_app`
>    refresh `zite.schema.json` from the live database.
> 3. `create_app` "Property Management" (internal) and "Resident Portal" (external),
>    then `create_automation` "run-daily-automation", "send-scheduled-announcements"
>    and "settle-online-payments". Use those names exactly: they produce
>    `apps/property-management`, `apps/resident-portal`,
>    `automations/run-daily-automation`, `automations/send-scheduled-announcements`
>    and `automations/settle-online-payments`, which is what this repo uses.
> 4. Copy the repo's files over `/workspace`. In every `apps/*/zite.config.json` and
>    `automations/*/zite.config.json`, keep the `id` the tool wrote and take
>    everything else from the repo. In the root `zite.config.json`, keep the
>    sandbox's `project` and `runtime` and add the repo's `integrations`.
> 5. `npm install --ignore-scripts --no-audit --no-fund`.
> 6. `check_app`, `commit`, then `publish_app` both apps and all three automations.

**3. Open the office app.** The first person to open it becomes its Admin and lands
in an empty workspace. To try it with data first, press **Load sample data** at the
bottom of **Settings → Organization**. That takes a few minutes because it posts
eight months of books, and it is only offered while the workspace has no properties,
people or transactions of its own. When you are ready for real data, remove it in
**Settings → Demo data**.

**4. Optional: AI and online payments.** Both are off until connected, and the app
works without them.

- **AI** (work order triage, listing descriptions): connect Anthropic to the
  Property Management app (`ZITE_ANTHROPIC_ACCESS_TOKEN`). Without it, triage falls
  back to keyword rules.
- **Online payments** (rent and application fees): connect Stripe to the Resident
  Portal and to the `settle-online-payments` automation (`ZITE_STRIPE_ACCESS_TOKEN`),
  then turn online payments on in **Settings → Rent & fees**. The automation skips its
  hourly run until it has the token. Until Stripe is connected, residents see your
  payment instructions.

Email goes out through Zite's built-in email integration, which needs no setup.

<p align="center">
  <img alt="Accounting: the register, bank activity and owner distributions" src=".github/assets/accounting.png">
</p>

---

## How it works

A Zite workspace is **one database with apps and automations on top of it**. Each
app is a TanStack Start app on React 19. The split that matters:

| Part | Where it runs |
| --- | --- |
| `apps/*/src/routes/` | File routes. `__root.tsx` is the document shell and `_app.tsx` the layout (`ssr: 'data-only'`); each route mounts a lazy page. |
| `apps/*/src/pages/`, `components/`, `lib/` | The browser. Pages read through TanStack Query. |
| `apps/*/src/functions/*.functions.ts` | Zite's runtime, server-side. One server function per file, built with `signedInFn` / `publicFn` from `zitejs/start` and `.validator(schema)`. |
| `apps/*/src/server/`, `packages/shared/server/` | Server-only helpers the functions import: the ledger, leases, email, reports. |
| `automations/*/src/index.ts` | Zite's runtime, on a schedule. Each exports `createAutomation({ description, on, run })`. |
| `packages/*` | Imported by both apps and the automations. No build step; consumed as TypeScript source. |
| `.zite/` | Generated: the typed database client and role types. Never edited by hand. |

```
apps/
  property-management/     the office app (internal)
    src/routes/            41 route files
    src/pages/             lazy page components the routes mount
    src/functions/         133 server functions
    src/server/            staff-only server helpers, reports, the sample-data loader
  resident-portal/         the portal (external)
    src/routes/            29 route files
    src/functions/         56 server functions (4 public, the rest need a sign-in)
    src/server/            portal identity, Stripe, per-area queries
automations/
  run-daily-automation/          daily at 6:00 America/Denver
  send-scheduled-announcements/  every 15 minutes
  settle-online-payments/        hourly, at 20 past
packages/
  shared/                  money, dates, roles, lease rules, templates; server/ has the ledger
  components/              shadcn/ui primitives and shared hooks
zite.schema.json           the 30 tables
```

The browser never touches the database. Pages call server functions
(`import { getDashboard } from '../functions/getDashboard.functions'`), and server
functions reach the database through `import { zite } from 'zitejs/db'`.

The three automations:

| Automation | Schedule | What it does |
| --- | --- | --- |
| `run-daily-automation` | Daily, 6:00 America/Denver | Recurring charges, late fees, rent reminders, renewal and move-out tasks, preventive maintenance work orders, vendor insurance alerts and last month's management fees. Every step is idempotent, so **Run now** in Settings → Automation never double-posts. |
| `send-scheduled-announcements` | Every 15 minutes | Sends announcements whose time has come and finishes sends that stopped part-way. |
| `settle-online-payments` | Hourly, at minute 20 | Brings pending and processing Stripe rent payments in line with Stripe, so each one that succeeded lands in the books exactly once. Abandoned checkouts are cancelled after three days. |

**[BRIEF.md](BRIEF.md)** covers how the code is organised, the platform's runtime
rules and the ledger engine. Read it before changing anything that touches money.

## Roles

| | Admin | Property Manager | Leasing Agent | Maintenance | Accountant |
| --- | :-: | :-: | :-: | :-: | :-: |
| Properties and units | ✓ | ✓ | view | view | view |
| Owners and statements | ✓ | ✓ | | | ✓ |
| Leasing, leases and residents | ✓ | ✓ | ✓ | | |
| Work orders, inspections, schedules | ✓ | ✓ | create | ✓ | |
| Vendors | ✓ | ✓ | | ✓ | ✓ |
| Receivables (payments, charges) | ✓ | ✓ | view | | ✓ |
| Payables | ✓ | ✓ | | | ✓ |
| Banking and reconciliation | ✓ | | | | ✓ |
| Reports | ✓ | ✓ | | | ✓ |
| Messages | ✓ | ✓ | ✓ | ✓ | ✓ |
| Announcements | ✓ | ✓ | | | |
| Settings and team | ✓ | | | | |

The matrix lives in `packages/shared/roles.ts` and is enforced by every server function; the UI
hides what a role can't do. Settings → Roles & permissions shows the full list.

---

## The data model

30 tables. Money is double-entry: nothing stores a balance.

```
Owners ──< Properties ──< Units ──< Leases >──< LeaseTenants >── Tenants
                │            │         ├──< RecurringCharges
                │            │         └──< Transactions ──< JournalLines >── Accounts
                │            │                   └──< Allocations (payment → charge, bill payment → bill)
                │            ├──< WorkOrders >── Vendors        ├──< Inspections
                │            └──< Listings ──< Inquiries        └──< Applications
                └──< MaintenanceSchedules · Reconciliations · Documents
Messages · Announcements · EmailTemplates · Tasks · Notifications · Activity · Views
Members · Settings · OnlinePayments
```

### Decisions worth knowing before extending it

**Every amount comes from the journal.** `packages/shared/server/ledger.ts` is the only
code that writes `Transactions`, `JournalLines` and `Allocations`. Each entry type
(charge, payment, credit, refund, deposit application, bill, bill payment, expense, owner
contribution and distribution, management fee, transfer, journal entry) has one function
that validates and posts balanced lines tagged with the property, unit, lease and vendor.
Lease balances, deposits held, bank balances, owner statements and every report are
aggregates over those lines, so they can't disagree. Payments apply oldest-first unless
told otherwise; a voided charge frees its payment to the next open charge.

**Books are kept per property.** Cash, receivables, payables and deposits carry a property
on every line, so a bill split across buildings is paid from each building's cash and an
owner statement reconciles to the bank lines for exactly their properties
(`packages/shared/server/ownerStatement.ts` reports any difference rather than hiding it).

**A renewal extends the same lease.** New end date, and a new rent recurring charge that
starts the first month not yet billed. The resident's ledger, deposit and history stay
continuous. Lease phase (Upcoming, Current, Expiring, Notice, Month-to-month…) and unit
occupancy are derived from dates in `packages/shared/leases.ts`, never stored.

**Both apps share `packages/shared`.** Money, dates, merge tags, templates, roles, lease
rules and all server helpers (who's asking, the ledger, statements, email, automation) are
imported by the staff app, the portal and the automations alike. There is one zod (4) for
the whole repo, and the code imports its v3-compatible API (`import { z } from 'zod/v3'`).

**Identity comes from the session.** Staff server functions resolve `getActor(context)` and
check a capability; portal functions resolve the verified email to a resident's leases, an
owner, a vendor or an applicant's applications, and scope every query to that. "Missing"
and "not yours" are the same not-found. Every function that takes input declares its schema
with `.validator(...)`, and the handler parses it again with `parseInput`, which turns a
failed parse into a sentence a person can read.

**Foreign keys are text columns.** Joins cast the uuid side (`p.id::text = w."propertyId"`)
and unset text is `''`, never `NULL` (`ref()` in `server/sql.ts` normalises it).

**Writes are sequential.** Zite rate-limits bursts of parallel database writes, so bulk
operations (loading sample data, bulk charges, announcements, demo removal) write one at a time or in
`bulkCreate` batches of 100, and long jobs stop well inside the platform's time limit and
resume on the next call (or, for announcements, the next automation run).

---

## Local development

```bash
npm install
npm run check   # route tree, type-check and loader rules for both apps and all three automations
npm run build   # vite build of every app and automation
```

Both run offline, and they are what CI runs (`.github/workflows/ci.yml`).

There is no local runtime or local database. Server functions and automations run on
Zite's runtime against a workspace database, so development happens against a real
workspace: install the solution (above), then edit in a Zite sandbox over MCP or in the
Zite editor, `check_app`, `commit` and `publish_app`.

---

## Tech stack

React 19 · TanStack Start, Router and Query · TypeScript · Vite · Tailwind CSS 3 ·
[shadcn/ui](https://ui.shadcn.com) · Radix · Recharts · dnd-kit · date-fns ·
Stripe · zod 4 · [zitejs](https://github.com/zite/zitejs) (database, server functions,
auth, email, PDF, uploads, automations) · [Claude](https://www.anthropic.com) for the
optional AI features.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), and
read [BRIEF.md](BRIEF.md) before changing anything in the ledger. Anything
security-related goes to [SECURITY.md](SECURITY.md) instead of a public issue.

## License

MIT. See [LICENSE](LICENSE). Third-party notices in [NOTICE](NOTICE).
