Welcome to the *HANAP — CSU Lost & Found Management System* repository (Team BL: Ronilo T. Omac, Cesar B. Orillan Jr., Axell V. Laag). Please follow these workflow rules whenever adding features, fixing bugs, or updating documentation.

---
## 1. Branching Rules
* **main is protected:** Never commit or push directly to main. main must always contain working, tested code.
* *Create a branch for every task:* Always branch off the latest main using one of these prefixes:
  * feature/<short-description> — new features or modules (e.g., feature/lost-found-reporting, feature/claim-verification)
  * fix/<short-description> — bug fixes (e.g., fix/login-validation-error)
  * docs/<short-description> — documentation updates (e.g., docs/style-guide, docs/readme-setup)
* *Delete merged branches:* Once your Pull Request is merged into main, delete the branch and run git pull on main before starting your next task.

---
## 2. Commit Message Conventions
Write clear, meaningful commit messages so our Git history serves as reliable project evidence:
* Use *imperative mood* (start with a verb like Add, Fix, Update, Refactor).
* Keep the subject line *50 characters or fewer*, with *no trailing period*.
* Reference the related SRS requirement (FR-xx / BR-xx) or GitHub issue (#xx) when applicable.
* Make small, frequent commits—never push one giant commit at the end of the week.

*Examples:*
* Add lost-item report submission form (FR-003)
* Fix form reset on failed API fetch (NFR-011)
* Update STYLE_GUIDE.md with HLD v1.1 layers

---
## 3. Pull Request & Code Review Process
1. Push your branch to GitHub (git push -u origin <branch-name>) and open a *Pull Request (PR)* targeting main.
2. Assign *at least one teammate* who did not write the code as the *Reviewer*.
3. The Reviewer checks the code against STYLE_GUIDE.md and our *Peer-Review Checklist* (SRS traceability, 2-space Prettier formatting, HLD v1.1 layer boundaries, error handling, and JSDoc requirement tags) within *48 hours*.
4. Resolve any requested changes before merging. Do not merge your own PR without peer approval.

---
## 4. Repository Hygiene & Integrity
* *No secrets in Git:* Never commit .env files, database passwords, or API keys. Keep sensitive settings in .env (ignored via .gitignore) and update .env.example if new variables are added.
* *Keep docs updated:* Update JSDoc comments and README.md in the same PR whenever you change setup steps or add features.
* *Honest commit history:* Commit only your own work under your own GitHub account—never commit on behalf of a teammate or rewrite shared history[cite: 1, 2, 30, 43].
Sent 4m ago
Compose
Write to CSC ta et



