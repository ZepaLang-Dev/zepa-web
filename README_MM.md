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
| Registry | `web` 0.3.0 live (`zepa add web`, Zepa >=2.15 လို); registry 79 packages, signing ကျန်သေး |
| HTTP server | `http_serve` က v2.15 တွင် ပါလာပြီ (dev server, sequential, TLS မပါ) |
| Password hashing | `auth` 0.2.0 တွင် Argon2id (legacy verify-and-upgrade ပါ) |
| Database | SQLite တကယ် run ရ, Postgres/MySQL/MongoDB/Redis builder-ready, driver tcp စောင့်နေဆဲ |
| Frontend | Inertia protocol-compatible by design, **adapter verification ကျန်သေး**; Vite dev/HMR verification ကျန်သေး |

Design က **v2.3 freeze** (docs/FLOW-V2.3.md): http_serve + static
(v2.15 တွင် ပါလာပြီ), argon2id (`auth` 0.2.0), blog MVP,
Inertia npm verification အစဉ်အတိုင်း မပြီးမချင်း surface
အသစ် မပေါင်း။ Implemented locally != verified != shipped။

## Quick start (0.3.0: @ screen blog)

```sh
zepa add web          # registry package (0.3.0 live)
# ဒါမှမဟုတ် ဒီ repo က starter dispatch demo run ပါ:
cd starter && zepa run src/main.zp && zepa run src/manage.zp
```

Project အသစ်: `zepa new myapp --template api` (bundled template များ: hello/cli/api/library), ပြီးရင် `zepa add web` (registry 79, web 0.3.0 live)။ Bundled `web` template မရှိပါ။
`new/dev/ship` command တွေက framework CLI design ပါ;
`dev` က v2.15 `http_serve` ဖြင့် run နိုင်ပြီ (dev server, sequential, TLS မပါ)။

## Docs

- Full flow EN/MM: `docs/FLOW-FINAL-DETAILED.md`,
  `docs/FLOW-FINAL-DETAILED_MM.md`
- Freeze patch: `docs/FLOW-V2.3.md`
- React/Vue/Inertia/Vite: `docs/FRONTEND-INTEGRATION.md`
- Server design: `docs/HTTP_SERVE.md`
- Full docs: https://zepalang-dev.github.io/Zepa-Docs/web/
- Docs site repo: ZepaLang-Dev/zepa-web-docs
  (live: https://zepalang-dev.github.io/zepa-web-docs/site/)

## License

MIT။ Topics: zepa, web-framework, mvt။
