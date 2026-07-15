# WMS Stage 6.5.1 Known Issues

## P0: Local MySQL Credential Blocker

MySQL is running and reachable on port 3306, but the available local credentials are invalid.

The 2026-07-15 re-run confirmed the same condition: `root` without a password
and `root` with the repository placeholder password are both rejected.

Impact:

- WMS SQL `001`-`005` cannot be executed.
- WMS table/index/menu seed verification cannot be completed.
- Real profile WMS API smoke cannot complete successfully.
- Stage 6.6 should remain blocked.

Required user action:

- Open a local MySQL administrator session.
- Create or confirm a non-production schema.
- Create a local development user.
- Set `PLATFORM_DB_URL`, `PLATFORM_DB_USER`, and `PLATFORM_DB_PASSWORD` in the local shell only.

## P1: Database Name Inconsistency

Current `application-dev.yml` defaults to `supply_chain_saas`, while historical SRM real-backend reports reference `supply_chain_saas_dev`.

Recommendation:

- Use `supply_chain_saas_dev` for local integration verification.
- Override `PLATFORM_DB_URL` locally instead of committing a password or machine-specific config.

## P1: DDL Not Yet Verified

The WMS SQL chain is prepared but not executed in this Stage 6.5.1 run. Do not enter inventory posting stages until table/index/menu seed verification is archived.

## P2: No Application-Local Template

The project does not currently include an `application-local.yml` template. This is acceptable, but developers must use environment variables or an untracked local file for credentials.
