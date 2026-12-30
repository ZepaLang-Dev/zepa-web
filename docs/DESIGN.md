# Zepa Web Framework — Django-like, batteries included (prep, local)

> **Status update (2026-12-31):** the status claims below are
> historical (written 2026-12-29) and are superseded by this
> note; the design history is kept intact. Current: Zepa
> v2.14.0 Latest (Linux + Windows binaries, macOS pending,
> `self_hosted=false`, B4 partial Linux + Windows only);
> `http_serve` is on master for v2.15, not in v2.14; registry
> live 79 packages, `web` 0.2.0 (others 0.1.0), signing
> pending; Zepa Web dispatch core in v2.14; argon2id pending
> (iterated SHA-256 now); SQLite runs, postgres/mysql/redis/
> mongodb builder/protocol-ready, need a TCP driver; Inertia
> adapter verification pending.


Status: **local prep, not pushed/published.** Core package `web` 0.1.0
test-passed on zepa 2.13.0; starter blog runs via dispatch demo.

## What exists now (`packages/web/src/main.zp`, pure, no permissions)

| Django piece | Zepa `web` |
|---|---|
| URL routing | `web_route(method, pattern, name, handler)`, `:param` segments, `web_reverse`, 404 vs 405+Allow |
| Views/request/response | `web_request`, query/form/JSON parsing, `web_html/json_response/redirect/not_found` |
| Middleware | list of `fn(req)->req|response`, short-circuit, security headers always |
| Templates | escaped `{{key}}` rendering (`web_render`), no code execution |
| Forms | `web_form_validate` (text/email/int/bool, required/min/max) + `web_form_html` with CSRF field |
| ORM models | `web_model/table/fields`, `web_ddl` (SQLite), parameterized `web_insert/select/update/delete` (values bound `?`, identifiers validated) |
| Migrations | `web_migration(old,new)` additive ADD COLUMN plan + warnings, never auto-drop |
| Auth | iterated SHA-256 salted password hash/verify, HMAC session token+expiry, CSRF token, `web_login_required` middleware (cookie session, 302 /login) |
| Admin | `web_admin_list_html(model, rows)` escaped table, `web_admin_form_fields(model)` |

Package integration: router pattern syntax, template escaping,
validate-style forms, sqlite `db_*` parameterized SQL, jwt/hmac
crypto builtins, cookies/headers maps — same conventions as the
55 registry packages, so `web` can join the registry as #56.

## Starter (`starter/`)

Blog app: model + DDL, home/detail/API/admin routes, dispatch demo.
`zepa run src/main.zp` prints DDL, `GET / -> 200`, API JSON.
Local copy `src/web.zp` until `web` is published to the registry,
then `import "web"` resolves via `zepa add web`.

## Honest blockers / next steps

1. **No HTTP server builtin** — no socket/listen in 2.13.0. Needed:
   `http_serve(port, handler)` guest builtin (capability-gated
   `network:listen`, request size/timeout caps, TLS later) or a
   `zepa serve` CLI command wrapping `web_dispatch`. Until then
   this is a dispatch core, not a runnable server.
2. Password hashing is iterated SHA-256, not bcrypt/argon2 —
   needs a password-hash builtin before real auth claims.
3. ORM is SQLite-dialect SQL generation; executing it uses the
   existing guest `db_open/db_exec/db_query` (sqlite package).
   Relations/joins, querysets, transactions wrapper: next batch.
4. Template inheritance/loops, static files, i18n, pagination
   wiring (packages exist), sessions store, user model + admin
   login pages: next batches on top of this core.
5. Publish path: 56-package tree packed+validated local
   (`zepa-packages-next56-repo`, UPLOAD-56.md), push via Browser,
   docs EN/MM + Discussion #28, then `zepa new registry:web`
   starter template. http_serve design: HTTP_SERVE.md;
   starter CLI shape: starter/src/manage.zp (serve/migrate/help).

## Verify

- `zepa test packages/web` → 1 passed (routing/forms/ORM/migration/
  auth/session/CSRF/login-guard/admin assertions).
- `zepa run starter/src/main.zp` → DDL + 200 + API JSON.

## v2.2 Patch (implemented local, see FLOW-V2.2.md)

1. api_where: published: true   # hide_from_api != row filter, draft leak closed
2. server_set: [author]        # never from body, from current user/token
3. @raw{field} html fields only, sanitized output
4. @endfor / @endif / @endblock (no single @end)
5. expose: form = validation + field generation only, no auto routes (0.1.0)
6. ref default on_delete: restrict
7. Secure cookie = prod/https only, HttpOnly+SameSite always on
8. Login throttle (15 min / 5 fails) in framework
9. Token guard = Authorization header only, never cookie

## v2.3 Freeze Patch (implemented local, see FLOW-V2.3.md)

Design frozen 2026-12-29. No new surfaces until http_serve +
static + curl test, argon2id, blog MVP clean-machine, Inertia
npm verification. Implemented locally != verified != shipped.

1. POST /api/v1/posts is auto-generated; manual duplicate =
   web_check error. Custom action example: /:id:int/publish.
2. Sanitize = allowlist (p br b i em strong a ul ol li code pre
   blockquote; a[href] http/https/mailto/relative, code[class]).
   @raw{} html-only; escaped @{} default; builtin sanitizer later.
3. http_serve v1 includes static serving (embedded public/,
   traversal guard, content-type, hashed cache, etag). Pure core
   web_static_serve implemented + test-passed.
4. Inertia protocol-compatible by design, adapter verification
   pending. Vite dev/HMR = 0.2; 0.1.0 quick start = @ blog.
5. CSRF form field + X-CSRF-TOKEN header. CORS same-origin
   default, opt-in exact origins, never * with credentials.
6. Session server-side SQLite, opaque cookie id, login rotate,
   logout delete, 14-day expiry.
7. @{} canonical; {{key}} legacy deprecated (0.2 warning,
   0.3 remove). Quote rule: strings quoted, identifiers not.
8. Pagination limit 20 default / 100 max, cursor envelope.
9. One model: web_shape_orm compiles Shape -> orm model.
10. Repo tag source of truth, registry publish by script,
    scaffold pins live versions only (web = "0.1.0" for now).
