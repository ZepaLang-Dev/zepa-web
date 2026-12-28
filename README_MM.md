# Zepa Web

**One declaration, explicit surfaces, per-field control.**
**Auto-generate the boring CRUD. Never auto-guess custom actions.**

Zepa Web က Zepa programming language အတွက် web framework ပါ:
MVT ကို ကိုယ်ပိုင်နာမည်နဲ့ — **Shape** (model), **Action** (view),
**Screen** (template, ကိုယ်ပိုင် `@` syntax, `{% %}` မဟုတ်) —
vertical feature slice, explicit wiring, safety default
(escaped screen, parameterized query, per-field expose,
fail-closed guard)။ Django/Laravel/Go/Rust pros ယူ, cons ငြင်း,
flow/structure/နာမည်/template syntax က Zepa ကိုယ်ပိုင်။

## Status (honest)

| Item | State |
|---|---|
| Core | Pure Zepa dispatch core (`src/main.zp`, permission မရှိ), zepa 2.13.0 test pass |
| Registry | `web` 0.1.0 live (`zepa add web`), v2.1+v2.2+v2.3+SPA က 0.2.0 re-pack pending |
| HTTP server | **`http_serve` builtin မရှိသေး** — clean-machine curl test မပြီးမချင်း runnable server မဟုတ်။ Design ပြီးပြီ, static-serving core implement ပြီးပြီ |
| Password hashing | Iterated SHA-256, argon2id/bcrypt မလာမချင်း ship gate fail |
| Database | SQLite တကယ် run ရ, Postgres/MySQL/MongoDB/Redis builder-ready, driver tcp စောင့်နေဆဲ |
| Frontend | Inertia protocol-compatible by design, **adapter verification pending**, Vite dev/HMR က 0.2 feature |

Design က **v2.3 freeze** (docs/FLOW-V2.3.md): http_serve + static,
argon2id, blog MVP, Inertia npm verification အစဉ်အတိုင်း
မပြီးမချင်း surface အသစ် မပေါင်း။ Implemented locally !=
verified != shipped။

## Quick start (0.1.0: @ screen blog)

```sh
zepa add web          # registry package (0.1.0 live)
cd starter && zepa run src/main.zp && zepa run src/manage.zp
```

Command (planned CLI, dispatch core အခု):
`zepa web new|dev|check|routes|test|ship` — check/routes/test က
core မှာ အခု run ရ, dev/ship က `http_serve` စောင့်နေဆဲ။

## Docs

- Full flow EN/MM: `docs/FLOW-FINAL-DETAILED.md`,
  `docs/FLOW-FINAL-DETAILED_MM.md`
- Freeze patch: `docs/FLOW-V2.3.md`
- React/Vue/Inertia/Vite: `docs/FRONTEND-INTEGRATION.md`
- Server design: `docs/HTTP_SERVE.md`
- Docs site repo: ZepaLang-Dev/zepa-web-docs

## License

MIT။ Topics: zepa, web-framework, mvt။
