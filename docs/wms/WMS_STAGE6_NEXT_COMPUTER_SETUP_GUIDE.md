# WMS Stage 6 Next Computer Setup Guide

## Tooling

Install or confirm:

1. Git.
2. Node.js 18 or newer.
3. JDK compatible with the project runtime.
4. Maven.
5. MySQL 8.
6. Redis, if running profiles that require Redis.

## Clone And Checkout

```powershell
git clone https://github.com/zyhou0523-collab/-SAAS.git
cd -SAAS
git fetch --all
git checkout backup/wms-migration-stage6.5.1-snapshot
git log --oneline -10
git status
```

If the backup branch cannot be fetched, return to the original machine and push it successfully first:

```powershell
git checkout backup/wms-migration-stage6.5.1-snapshot
git status
git push -u origin backup/wms-migration-stage6.5.1-snapshot
```

Do not use `--force`.

## Database Setup

Create a non-production local schema and user. Use a placeholder here; set the real password only on the local machine.

```sql
CREATE DATABASE IF NOT EXISTS supply_chain_saas_dev
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

CREATE USER IF NOT EXISTS 'supply_dev'@'localhost'
  IDENTIFIED BY '<your-local-password>';

GRANT ALL PRIVILEGES ON supply_chain_saas_dev.* TO 'supply_dev'@'localhost';
FLUSH PRIVILEGES;
```

## Local Environment Variables

Set values in the shell only. Do not commit them.

```powershell
$env:PLATFORM_DB_URL='jdbc:mysql://127.0.0.1:3306/supply_chain_saas_dev?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_0900_ai_ci&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false'
$env:PLATFORM_DB_USER='supply_dev'
$env:PLATFORM_DB_PASSWORD='<your-local-password>'
```

## Execute WMS SQL

Run in order after confirming the active database:

```sql
SELECT DATABASE();
```

Scripts:

1. `sql/mysql/wms/001_wms_stage6_2_schema.sql`
2. `sql/mysql/wms/002_wms_stage6_2_menu_permission_seed.sql`
3. `sql/mysql/wms/003_wms_stage6_3_read_model_seed.sql`
4. `sql/mysql/wms/004_wms_stage6_4_persistence_indexes.sql`
5. `sql/mysql/wms/005_wms_stage6_5_inbound_draft.sql`
6. `sql/mysql/wms/validation/stage6_5_mysql_validation.sql`

## Build And Smoke

```powershell
cd backend
mvn -pl module-wms -am test
mvn -pl platform-bootstrap -am package -DskipTests
```

Preview smoke:

```powershell
java -jar backend/platform-bootstrap/target/platform-bootstrap-0.1.0-SNAPSHOT.jar --spring.profiles.active=preview
```

dev profile smoke:

```powershell
$env:SPRING_PROFILES_ACTIVE='dev'
java -jar backend/platform-bootstrap/target/platform-bootstrap-0.1.0-SNAPSHOT.jar
```

Only continue to Stage 6.6 after MySQL validation and smoke pass.
