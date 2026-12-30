# Zepa Web — Flow v2.1 (implemented core, MVP scope)

> **Status update (2026-12-31):** historical design document;
> status claims below are superseded. Current: Zepa v2.14.0
> Latest (Linux + Windows, macOS pending, `self_hosted=false`,
> B4 partial Linux + Windows); `http_serve` on master for
> v2.15, not in v2.14; registry 79 packages, `web` 0.2.0 live,
> signing pending; dispatch core in v2.14; argon2id pending
> (iterated SHA-256); SQLite runs, other DBs builder/protocol-
> ready needing a TCP driver; Inertia verification pending.


Status: v2.1 core implemented + test-passed in `packages/web`
(dispatch core; `http_serve` builtin still pending — not a runnable
server yet). Slogan: **"One declaration, explicit surfaces,
per-field control. Auto-generate the boring CRUD. Never
auto-guess custom actions."**

## Own Screen syntax (ကိုယ်ပိုင် — not {% %}, not {{ }})

Zepa does not copy Django/Jinja `{% %}` or mustache blocks:

```
@{post.title}              escaped output, dotted path only
@raw{post.body_html}       explicit unescaped output
@for post in posts         loop, header ends at newline
    <li>@{post.title}</li>
@endfor
@if post.published
    LIVE
@else
    DRAFT
@endif
@layout main               first line of a screen
@slot title ... @endslot   named slot; layout: @yield title
@yield                     layout placeholder for page content
```

Rules: expressions are dotted paths only (no calls, no arbitrary
code — `web_template_check` rejects them); `@media`/emails and
other `@words` pass through untouched; legacy `{{key}}` still
renders flat keys for compatibility. API: `web_screen_render`,
`web_screen(page, layout, values)`, `web_template_check`.

## Field-level expose

```zepa
shape = web_shape("posts", fields, ["admin", "api", "form"], {
    "readonly": ["created_at"],       # shown, never editable
    "hide_from_api": ["published"],   # draft flag never in JSON
    "api_write": ["title", "body"],   # API writes only these
    "guard": "login",                 # form create/edit
    "admin_search": ["title"]})
```

`web_api_view` (id + visible fields only), `web_write_filter`
(mass-assignment guard: readonly/hidden/auto/unknown dropped),
`web_visible_fields` / `web_editable_fields`,
`web_shape_form_fields`, `web_field_ex` (max/default/index/ref/
auto), `web_index_ddl`. Nothing exposed unless listed.

## Per-route guards + typed params

Global middleware = security headers only. CSRF/login/token are
per-route (Bearer API POST must not need CSRF):

```zepa
web_route_guarded("POST", "/post", "create", create_post,
    [web_login_guard(secret, now), web_csrf_guard(secret)])
web_route_guarded("POST", "/api/v1/posts", "api-create", create_api,
    [web_token_guard(token)])
web_route("GET", "/post/:id:int", "detail", post_detail)
# :id:int -> handler gets int; /post/abc does not match (404)
```

Session cookie: `web_session_cookie` = HttpOnly + SameSite=Lax
(+ Secure in prod). API errors: `web_api_error` envelope
`{"error": {"code", "message"}}`, pagination `web_api_page`
`{"data": [...], "next_cursor": ...}`, versioned `/api/v1/`.

## Commands (prep — dispatch core today)

```
zepa web new myapp   # scaffold (planned CLI wiring)
zepa web dev         # needs http_serve builtin (pending)
zepa web check       # web_check: routes/shapes/screens, no run
zepa web routes      # web_routes_table: resolved table + guards
zepa web test        # web_test_client: dispatch, no server
zepa web ship        # web_ship_check gate, then one binary
zepa web migrate     # tiered plan preview
```

Starter `src/manage.zp` runs routes/check/test/migrate today.
Manual routes always win over future auto CRUD; conflicts are
check errors, not runtime surprises.

## Migration tiers + ship gate

`web_migration_plan`: **safe** add column/index · **review**
rename candidate, type change, required/unique/max tightening ·
**blocked** drop (manual only, never auto). `schema.lock` lives
at project root (version-controlled), plans in `migrations/`,
DB file alone in `data/` (gitignored).

`web_ship_check` fails closed: debug on, password hashing not
argon2id/bcrypt, missing schema.lock, secret < 16 chars.
Order: http_serve → session+CSRF → argon2id/bcrypt builtin →
account feature. Iterated SHA-256 stays dev-only until then.

## MVP scope (0.1.0) vs later

| Phase | In | Out (honest) |
|---|---|---|
| 0.1.0 MVP | http_serve minimal (pending builtin), SQLite, Shape/Action/Screen blog end-to-end, form+CSRF, session login, migration safe tier, check/routes/test | Postgres/MySQL/Mongo/Redis drivers (builder-ready only), auto API, admin polish |
| 0.2 | Auto API `/api/v1/` + token guard, admin list/search/form, relations queryset | Bulk admin, audit log |
| 0.3 | Postgres driver (tcp builtin), admin filter/pagination, migration review flow | MySQL/Mongo/Redis drivers |

One surface end-to-end on the blog first; the next surface copies
a proven pattern, not a promise.

## Verify

- `zepa test .` in `packages/web` — screen syntax, expose,
  guards, typed params, check/routes/test, migration tiers,
  ship gate (plus all v0.1.0 routing/ORM/auth tests).
- Starter `src/main.zp` + `src/manage.zp` run on zepa 2.13.0.
