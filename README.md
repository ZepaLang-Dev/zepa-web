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
| Registry | `web` 0.2.0 live (`zepa add web`); registry 79 |
| HTTP server | `http_serve` is on master for v2.15 and is not in v2.14 — not a runnable server on v2.14 until the clean-machine curl test passes on the v2.15 release. Design finished, static-serving core implemented |
| Password hashing | Iterated SHA-256; ship gate fails until argon2id/bcrypt |
| Databases | SQLite runs for real; Postgres/MySQL/MongoDB/Redis builder-ready, drivers pending tcp |
| Frontend | Inertia protocol-compatible by design, **adapter verification pending**; Vite dev/HMR verification pending |

Design is **frozen at v2.3** (docs/FLOW-V2.3.md): no new surfaces
until http_serve + static (on master for v2.15, not in v2.14),
argon2id, blog MVP, and Inertia npm verification land in order.
Implemented locally != verified != shipped.

## Quick start (0.2.0: @ screen blog)

```sh
zepa add web          # registry package (0.2.0 live)
# or run the starter dispatch demo from this repo:
cd starter && zepa run src/main.zp && zepa run src/manage.zp
```

New project: `zepa new myapp --template api` (bundled templates: hello/cli/api/library), then `zepa add web` (registry 79, web 0.2.0 live). There is no bundled `web` template.
Commands `new/dev/ship` are framework CLI design; `dev/ship`
wait for the v2.15 release containing `http_serve` (on master,
not in v2.14).

## Shape / Action / Screen

```zepa
shape Post {
    title: string @label("Title") @max(200) @expose("public")
    body: text @expose("public")
    draft: bool @default(false) @expose("admin")
}
action blog_show(req, slug) { return render("blog/show", post) }
```

Screen: `@layout('base') @section('content') {{ post.title }} @end`
— escaped by default; `{{{ raw }}}` requires `@trusted`.

## Docs

- Design freeze: `docs/FLOW-V2.3.md`
- Slice spec: `docs/SLICE.md`
- Full docs: https://zepalang-dev.github.io/Zepa-Docs/web/

## License

MIT
