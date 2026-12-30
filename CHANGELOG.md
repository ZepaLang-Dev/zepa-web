# Changelog

## 0.2.0 (live, 2026-12-31 status)
- Registry `web` 0.2.0 live (`zepa add web`); registry 79
  packages, signing pending. Includes the v2.1 + v2.2 + v2.3
  freeze + SPA core previously listed as unreleased below.
- Zepa Web dispatch core is in Zepa v2.14.0 (Latest, Linux +
  Windows binaries, macOS pending). `http_serve` is on master
  for v2.15 and is not in v2.14.
- Still pending: argon2id (iterated SHA-256 now), TCP drivers
  for postgres/mysql/redis/mongodb (builder/protocol-ready;
  SQLite runs), Inertia adapter verification.

## Unreleased (v2.3 freeze, local)
- Auto CRUD conflict check, allowlist sanitizer, static serving
  core, CSRF header + CORS, server-side sessions, legacy
  template deprecation + quote rule, pagination bounds,
  Shape -> orm model compile. See docs/FLOW-V2.3.md.
- v2.1/v2.2/SPA core included. (Historical note: at the time
  of writing the registry re-pack as 0.2.0 was pending and the
  scaffold pin stayed web = "0.1.0"; 0.2.0 is now live, see
  above.)

## 0.1.0 (historical)
- Registry package #56 at the time: routing, ORM/migrations,
  admin, auth, templates, forms dispatch core. `http_serve`
  was pending then; it is now on master for v2.15, not in
  v2.14 (see 0.2.0 above).
