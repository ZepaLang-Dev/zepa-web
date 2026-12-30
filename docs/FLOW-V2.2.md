# Zepa Web — v2.2 Patch (implemented, local)

> **Status update (2026-12-31):** historical design document;
> status claims below are superseded. Current: Zepa v2.14.0
> Latest (Linux + Windows, macOS pending, `self_hosted=false`,
> B4 partial Linux + Windows); `http_serve` on master for
> v2.15, not in v2.14; registry 79 packages, `web` 0.2.0 live,
> signing pending; dispatch core in v2.14; argon2id pending
> (iterated SHA-256); SQLite runs, other DBs builder/protocol-
> ready needing a TCP driver; Inertia verification pending.


Source: user review `Zepa_Web___Flow_v2.1_Final...v2_4_gv5h.md`.
All 9 decisions implemented in `packages/web/src/main.zp`
(starter copy `starter/src/web.zp` synced), tests in
`packages/web/tests/main_test.zp`, zepa 2.13.0 test pass.
Not pushed/published; registry `web` 0.1.0 live is pre-v2.1 —
re-pack as 0.2.0 with v2.1+v2.2 before Browser push.

1. `api_where: {"published": true}` — ROW filter, distinct from
   `hide_from_api` (field hiding). `web_api_rows` filters rows
   then hides fields; `web_api_select` binds it as `?` params.
   Draft rows/body cannot leak to the public API. Admin (login
   guarded) still sees drafts.
2. `server_set: ["author"]` — value from session/token only.
   `web_create_data` = client-writable subset + server-set;
   client-sent `author: 999` is dropped. `web_check` rejects
   server_set overlapping api_write/readonly.
3. `@raw{field}` only for `html` fields (`web_check` error
   otherwise), output passed through `web_sanitize_html`
   (script/iframe/object/embed/form/style/link/meta blocks,
   `javascript:`, inline `on*=` handlers stripped).
4. Distinct end tags only: `@endfor/@endif/@endblock/@endslot`;
   bare `@end` is a `web_template_check` error. `@block/@endblock`
   work as slot aliases in `web_screen`.
5. `expose: form` = generated validation + field generation
   only (0.1.0), no auto form routes. Manual action +
   `web_shape_validate(shape, data)`, re-render with errors/old.
   Auto form routes arrive with 0.2 admin.
6. `ref` fields: `on_delete` defaults to `restrict`;
   `cascade/set_null/set_default` must be explicit. DDL emits
   `FOREIGN KEY ... ON DELETE ...`; invalid values fail check.
7. Secure cookie prod/https only (`web_session_cookie_for`);
   dev localhost off so login works on http://127.0.0.1.
   HttpOnly + SameSite=Lax always on.
8. Login throttle in framework: `web_login_throttle` —
   5 failures / 15 min locks the key 15 min (pure state map,
   app persists it). Correct password during lockout still denied.
9. Token guard = `Authorization: Bearer` header only; a cookie
   carrying the token is rejected (CSRF separation kept).

Optional items also done: test-client login/CSRF helpers
(`web_test_login_headers`, `web_test_csrf_value`); missing screen
variable dev-raise / prod-empty (`web_screen_render_mode`);
argon2id PHC format fixed (`web_argon2_phc` / `web_argon2_phc_ok`,
`$argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>`) — the hash
builtin itself is still pending, ship gate still blocks SHA-256.

Honest limits unchanged: no `http_serve` builtin yet (dispatch
core, not a runnable server); password hashing iterated SHA-256
until argon2id/bcrypt builtin; SQLite is the only runnable DB.
