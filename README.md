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
| Registry | `web` 0.3.0 live (`zepa add web`, needs Zepa >= 2.15); registry 79; `auth` 0.2.0 (Argon2id) |
| HTTP server | `http_serve` ships in v2.15 (dev server, sequential, no TLS); static-serving core implemented |
| Password hashing | Argon2id in `web` 0.3.0 / `auth` 0.2.0; legacy iterated SHA-256 hashes upgrade on login |
| Databases | SQLite runs for real; Postgres/MySQL/MongoDB/Redis builder-ready, drivers pending tcp |
| Frontend | Inertia protocol-compatible by design, **adapter verification pending**; Vite dev/HMR verification pending |

Design is **frozen at v2.3** (docs/FLOW-V2.3.md): no new surfaces
until http_serve + static (shipped in v2.15),
argon2id (web 0.3.0 / auth 0.2.0), blog MVP, and Inertia npm verification land in order.
Implemented locally != verified != shipped.

## Quick start (0.3.0: @ screen blog)

```sh
zepa add web          # registry package (0.3.0 live)
# or run the starter dispatch demo from this repo:
cd starter && zepa run src/main.zp && zepa run src/manage.zp
```

New project: `zepa new myapp --template api` (bundled templates: hello/cli/api/library), then `zepa add web` (registry 79, web 0.3.0 live, needs Zepa >= 2.15). There is no bundled `web` template.
Commands `new/dev/ship` are framework CLI design; `dev/ship`
use `http_serve`, shipped in v2.15.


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
