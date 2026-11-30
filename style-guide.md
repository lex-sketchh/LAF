# HANAP Coding Style Guide

**Project:** HANAP — CSU Lost & Found Management System  
**Team:** BL (Ronilo T. Omac, Cesar B. Orillan Jr., Axell V. Laag)  
**Tech Stack:** HTML5, CSS3, JavaScript (ES2022+), Node.js (Express), PostgreSQL  

---

## 1. Naming Rules
Use clear, descriptive names that match our UML classes and database tables. Avoid single-letter variable names (except loop counters like `i` or event `e`).

* **Variables & Functions (`camelCase`):** `activeModalReportId`, `submitReportForm()`, `loadUserRecords()`
* **Booleans (`is`, `has`, `can` + `camelCase`):** `isFoundOpen`, `isStaff`, `isAdmin`, `hasApprovedClaim`
* **Classes & Models (`PascalCase`):** `ItemReport`, `ClaimController`, `StatusChangeService`, `DatabaseGateway`
* **Constants & Statuses (`UPPER_SNAKE_CASE`):** `API_BASE`, `MAX_PHOTO_MB`, `CLAIM_PENDING`, `RETURNED`
* **Database Tables & Columns (`snake_case`):** `item_reports`, `activity_logs`, `report_id`, `custody_location`
* **HTML IDs & CSS Classes (`kebab-case`):** `#register-form`, `#items-grid`, `.status-badge`, `.btn-primary`

---

## 2. Formatting Rules
* **Indentation:** 2 spaces everywhere (JavaScript, HTML, CSS, SQL). No tabs.
* **Line Length:** Keep lines under **100 characters**.
* **Strings & Semicolons:** Use double quotes (`"..."`) for strings, backticks (`` `...` ``) for template variables, and end JS statements with semicolons (`;`).
* **CSS Variables:** Always use the color and font variables in `:root` (e.g., `var(--bg-surface)`, `var(--color-accent)`) instead of raw hex codes.

---

## 3. Folder & Architecture Rules
Our code follows the 4 layers in **Refined HLD v1.1**:
* `src/presentation/` — Views (`AccountUI`, `ReportingUI`, `StaffAdminUI`), HTML, and CSS
* `src/application/` — Access Guard + controllers (`accounts`, `reporting`, `claims`, `notifications`, `account-admin`, `dashboard-reports`)
* `src/domain/` — Entities (`User`, `ItemReport`, `Claim`, etc.), enums, and `StatusChangeService`
* `src/data-access/` — `DatabaseGateway` and SQL queries

**Key Architecture Rules:**
* **Top-Down Calls Only:** `presentation/` calls `application/` → `domain/` → `data-access/`. Never skip layers or let `domain/` import from `application/`.
* **One Auth Check (`Access Guard`):** Check login sessions and user roles in one shared middleware (`NFR-002`) instead of repeating checks inside every route.
* **One Status Update Path (`StatusChangeService`):** All status changes, `ActivityLog` entries, and notifications must go through `StatusChangeService` (`BR-003`).
* **Archive, Never Delete (`BR-008`):** Set old or duplicate reports to `Closed` (archived) and deactivate inactive users. Never permanently delete records with SQL `DELETE`.
* **Keep Functions Small:** One job per function (aim for under 40 lines).

---

## 4. Constants (No "Magic Numbers")
Put fixed limits in named constants at the top of the file so they are easy to find and update:

```javascript
const MAX_PHOTO_MB = 5;               // FR-003, FR-004
const MAX_MESSAGE_LENGTH = 500;       // FR-015
const MAX_DESCRIPTION_LENGTH = 1000;  // SRS Section 6.2
const SESSION_TIMEOUT_MIN = 30;       // FR-002
const MAX_FAILED_LOGINS = 5;          // NFR-004

```

Secrets: Never push passwords, database URLs, or API keys to GitHub. Keep them in .env (listed in .gitignore).

5. Errors, Security, and Privacy
Catch Every Error: Wrap all fetch() and database calls in try / catch. Never leave a catch block empty.
Keep User Input on Failure (NFR-011): If saving fails or the internet drops, show a clear message and keep what the user already typed in the form.
Prevent XSS: Always wrap user text in escapeHtml() before placing it inside innerHTML.
Hide Private Details (BR-004, NFR-005): Never send a reporter's email, phone number, or University ID to public search or item detail screens.
Safe Login Errors (FR-002): Always show "Invalid email or password."—never reveal which one was wrong.

---

6. Comments & Documentation
Function Docstrings (JSDoc): Add a short comment block above every main function explaining what it does and which SRS requirement (FR-xx / BR-xx) it implements:

/**
 * Saves a new lost or found item report with status Open.
 * Implements FR-003, FR-004, and BR-001.
 */
async function submitReport(reportData) { ... }

Inline Comments: Explain why a special rule exists (e.g., // BR-006: Remarks are required when rejecting a claim), not what the code literally says. Delete commented-out code before committing.

---

This version keeps every rule required by the **Module 10 rubric** (naming, formatting, HLD structure, constants, error handling, and requirement-linked docstrings) while removing dense jargon so your whole team can follow it easily during code reviews[cite: 1].

