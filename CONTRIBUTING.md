# Contributing to Zepa Web

Design is frozen at v2.3 (see docs/FLOW-V2.3.md). No new
surfaces until http_serve + static + curl test, argon2id, blog
MVP clean-machine, and Inertia adapter npm verification land,
in that order. Implemented locally != verified != shipped -
keep claims honest in code, docs, and commit messages.

- Run `zepa test .`, `zepa check src/main.zp`,
  `zepa fmt --check src/main.zp` before pushing.
- Docs update with every completed step, EN and MM.
- Security defaults are non-negotiable: escaped screens,
  parameterized queries, per-field expose, fail-closed guards.
