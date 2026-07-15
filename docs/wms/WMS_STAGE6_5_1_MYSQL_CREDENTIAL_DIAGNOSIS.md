# WMS Stage 6.5.1 MySQL Credential Diagnosis

## Branch And Baseline

- Current branch: `codex/wms-stage6.5.1-mysql-ddl-verification`
- Base branch: `codex/wms-stage6.5-persistence-validation-and-inbound-draft`
- Base commit: `ac3a570ac789b1d50c71f565de36adb1fd7ea5d1`

## Local Service Status

- MySQL service `MYSQL80`: running.
- Redis service `Redis`: running.
- TCP probe for `127.0.0.1:3306`: reachable.
- Re-run time: 2026-07-15 23:00 Asia/Shanghai.

This confirms the blocker is not a stopped MySQL service or closed local port.

## Project Configuration Sources

Checked files:

- `.env.example`
- `.env.local` was checked and does not exist.
- `backend/platform-bootstrap/src/main/resources/application-dev.yml`
- `backend/platform-bootstrap/src/main/resources/application-local.yml` was checked and does not exist.
- `backend/platform-bootstrap/src/main/resources/application-test.yml`
- `backend/platform-bootstrap/src/main/resources/application-prod.yml`
- `backend/platform-bootstrap/README.md`
- `scripts/README.md`
- `sql/mysql/wms/README.md`

Findings:

- No `.env` or `.env.local` file exists in the repository root.
- No `application-local.yml` exists.
- Current process has no `PLATFORM_DB_URL`, `PLATFORM_DB_USER`, `PLATFORM_DB_PASSWORD`, `MYSQL_ROOT_PASSWORD`, or `MYSQL_DATABASE` environment variables set.
- `application-dev.yml` defaults to database `supply_chain_saas`, user `root`, and a placeholder password.
- Historical SRM documents mention `supply_chain_saas_dev`; current dev profile defaults to `supply_chain_saas`.

Non-sensitive effective default connection target:

| Item | Value |
| --- | --- |
| host | `localhost` / `127.0.0.1` |
| port | `3306` |
| database | `supply_chain_saas` from current dev profile |
| username | `root` |
| password | masked; repository placeholder was tested and rejected |

## Login Attempts

Attempts were made only against local `127.0.0.1:3306`.

| Attempt | Result |
| --- | --- |
| root without password | Access denied |
| root with repository placeholder password | Access denied |

No real password was printed, written to a file, or committed.

Because no valid non-sensitive credential source was available, WMS DDL execution
was intentionally not attempted in this re-run.

## Diagnosis

The local Windows MySQL instance is running, but its configured credentials do not match the repository placeholders. This is consistent with one of the following:

- MySQL Installer initialized `root` with a different password.
- `root` password login has been disabled or changed.
- A non-root application user exists but has not been provided through environment variables.
- Project docs and current dev profile disagree on whether the local schema should be `supply_chain_saas` or `supply_chain_saas_dev`.

## Safe Local Fix Template

Run the following manually in a local MySQL administration session. Replace the placeholder password locally and do not commit it.

```sql
CREATE DATABASE IF NOT EXISTS supply_chain_saas_dev
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

CREATE USER IF NOT EXISTS 'supply_dev'@'localhost'
  IDENTIFIED BY '<set-a-local-strong-password>';

GRANT ALL PRIVILEGES ON supply_chain_saas_dev.* TO 'supply_dev'@'localhost';
FLUSH PRIVILEGES;
```

Then start the backend with environment variables set only in the local shell:

```powershell
$env:PLATFORM_DB_URL='jdbc:mysql://127.0.0.1:3306/supply_chain_saas_dev?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_0900_ai_ci&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false'
$env:PLATFORM_DB_USER='supply_dev'
$env:PLATFORM_DB_PASSWORD='<local-password-not-committed>'
```
