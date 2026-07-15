# WMS Stage 6 Current Blockers

## P0 MySQL Credential Blocker

MySQL service is running and port `3306` is reachable, but available credentials do not authenticate.

Observed status:

- `root` without password: rejected.
- `root` with repository placeholder password: rejected.
- Repository placeholder password: `change-me-local`, not a real secret.
- No tracked `.env`, `.env.local`, or `application-local.yml` should be used for real passwords.

## Impact

- WMS SQL `001` through `005` has not been executed against a real MySQL schema.
- WMS table creation has not been verified in MySQL.
- WMS indexes have not been verified in MySQL.
- `tenant_id` coverage has not been verified in MySQL.
- WMS menu permission seeds have not been verified in MySQL.
- T10001/T10002 real database seed differences have not been verified in MySQL.
- dev profile WMS API smoke cannot prove real MySQL persistence until login works.

## What Is Already Known

- Preview profile works and uses memory fallback.
- dev profile is wired toward Hikari/MySQL persistence, but authentication fails.
- This is an environment/credential blocker, not evidence that the WMS business code path is missing.

## Stage Decision

Do not enter Stage 6.6 until MySQL DDL execution and validation are complete.
