# Zepa Web

**One declaration, explicit surfaces, per-field control.**
**Auto-generate the boring CRUD. Never auto-guess custom actions.**

Zepa Web is the web framework for the Zepa programming language:
MVT with its own names — **Shape** (model), **Action** (view),
**Screen** (template, own `@` syntax, no `{% %}`) — in vertical
feature slices, with explicit wiring and safety defaults
(escaped screens, parameterized queries, per-field exposure,
fail-closed guards). Django/Laravel/Go/Rust pros, cons refused;
flow, structure, names, and template syntax are Zepa's own.

## Status (honest)

| Item | State |
|---|---|
| Core | Pure Zepa dispatch core (`src/main.zp`, no permissions), test-passed on zepa 2.13.0 |
| Registry | `web` 0.1.0 live (`zepa add web`); v2.1+v2.2+v2.3+SPA re-pack as 0.2.0 pending |
| HTTP server | **No `http_serve` builtin yet** — not a runnable server until the clean-machine curl test passes. Design finished, static-serving core implemented |
| Password hashing | Iterated SHA-256; ship gate fails until argon2id/bcrypt |
| Databases | SQLite runs for real; Postgres/MySQL/MongoDB/Redis builder-ready, drivers pending tcp |
| Frontend | Inertia protocol-compatible by design, **adapter verification pending**; Vite dev/HMR is a 0.2 feature |

Design is **frozen at v2.3** (docs/FLOW-V2.3.md): no new surfaces
until http_serve + static, argon2id, blog MVP, and Inertia npm
verification land in order. Implemented locally != verified
!= shipped.

## Quick start (0.1.0: @ screen blog)

```sh
zepa add web          # registry package (0.1.0 live)
# or run the starter dispatch demo from this repo:
cd starter && zepa run src/main.zp && zepa run src/manage.zp
```

```zepa
import "web"
# Shape: one declaration, explicit surfaces, per-field control
let post_shape = web_shape("posts",
    [web_field_ex("title", "text", true, false, {"max": 120}),
     web_field("body", "text", true, false),
     web_field("published", "bool", false, false)],
    ["admin", "form"],
    {"hide_from_api": ["published"], "api_where": {"published": true},
     "api_write": ["title", "body"], "guard": "login"})
```

Commands (planned CLI, dispatch core today):
`zepa web new|dev|check|routes|test|ship` — check/routes/test
run on the core now (`web_check`, `web_routes_table_all`,
`web_test_client`); dev/ship wait for `http_serve`.

## Docs

- Full flow EN/MM: `docs/FLOW-FINAL-DETAILED.md`,
  `docs/FLOW-FINAL-DETAILED_MM.md`
- Freeze patch: `docs/FLOW-V2.3.md`
- React/Vue/Inertia/Vite: `docs/FRONTEND-INTEGRATION.md`
- Server design: `docs/HTTP_SERVE.md`
- Docs site repo: ZepaLang-Dev/zepa-web-docs

## License

MIT. Topics: zepa, web-framework, mvt.
