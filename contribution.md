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
