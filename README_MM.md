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
| Registry | `web` 0.2.0 live (`zepa add web`); registry 79 packages, signing ကျန်သေး |
| HTTP server | `http_serve` က master မှာ v2.15 အတွက် ရှိပြီး v2.14 ထဲ မပါ — v2.15 release မှာ clean-machine curl test မပြီးမချင်း v2.14 မှာ runnable server မဟုတ်။ Design ပြီးပြီ, static-serving core implement ပြီးပြီ |
| Password hashing | Iterated SHA-256, argon2id/bcrypt မလာမချင်း ship gate fail |
| Database | SQLite တကယ် run ရ, Postgres/MySQL/MongoDB/Redis builder-ready, driver tcp စောင့်နေဆဲ |
| Frontend | Inertia protocol-compatible by design, **adapter verification ကျန်သေး**; Vite dev/HMR verification ကျန်သေး |

Design က **v2.3 freeze** (docs/FLOW-V2.3.md): http_serve + static
(master မှာ v2.15 အတွက်၊ v2.14 ထဲ မပါ), argon2id, blog MVP,
Inertia npm verification အစဉ်အတိုင်း မပြီးမချင်း surface
အသစ် မပေါင်း။ Implemented locally != verified != shipped။

## Quick start (0.2.0: @ screen blog)

```sh
zepa add web          # registry package (0.2.0 live)
# ဒါမှမဟုတ် ဒီ repo က starter dispatch demo run ပါ:
cd starter && zepa run src/main.zp && zepa run src/manage.zp
```

Project အသစ်: `zepa new myapp --template api` (bundled template များ: hello/cli/api/library), ပြီးရင် `zepa add web` (registry 79, web 0.2.0 live)။ Bundled `web` template မရှိပါ။
`new/dev/ship` command တွေက framework CLI design ပါ;
`dev/ship` က `http_serve` ပါတဲ့ v2.15 release ကို စောင့်ရမယ်
(master မှာရှိ၊ v2.14 ထဲ မပါ)။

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
