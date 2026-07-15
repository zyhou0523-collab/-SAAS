# WMS Stage 6 MySQL Recovery And Validation Guide

## Goal

Repair local MySQL credentials and complete Stage 6.5.1 real database validation. Do not use a production database.

## Recover Or Create A Local Account

If `root` is unknown, use MySQL Installer or a local administrative recovery method to reset it. After login, create a dedicated development schema and user:

```sql
CREATE DATABASE IF NOT EXISTS supply_chain_saas_dev
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

CREATE USER IF NOT EXISTS 'supply_dev'@'localhost'
  IDENTIFIED BY '<your-local-password>';

GRANT ALL PRIVILEGES ON supply_chain_saas_dev.* TO 'supply_dev'@'localhost';
FLUSH PRIVILEGES;
```

Never write the real password into Git, docs, shell history intended for sharing, screenshots, or committed config files.

## Set Local Environment Variables

```powershell
$env:PLATFORM_DB_URL='jdbc:mysql://127.0.0.1:3306/supply_chain_saas_dev?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_0900_ai_ci&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false'
$env:PLATFORM_DB_USER='supply_dev'
$env:PLATFORM_DB_PASSWORD='<your-local-password>'
```

## Execute SQL In Order

Confirm database first:

```sql
SELECT DATABASE();
```

Run:

1. `sql/mysql/wms/001_wms_stage6_2_schema.sql`
2. `sql/mysql/wms/002_wms_stage6_2_menu_permission_seed.sql`
3. `sql/mysql/wms/003_wms_stage6_3_read_model_seed.sql`
4. `sql/mysql/wms/004_wms_stage6_4_persistence_indexes.sql`
5. `sql/mysql/wms/005_wms_stage6_5_inbound_draft.sql`

Then run:

```text
sql/mysql/wms/validation/stage6_5_mysql_validation.sql
```

## Validate Required Evidence

Archive evidence that proves:

- WMS tables exist.
- Required `tenant_id` columns exist.
- Stage 6.4 and Stage 6.5 indexes exist.
- WMS menu and permission seeds exist.
- T10001 is authorized for WMS.
- T10002 is rejected for WMS.
- Inbound draft tables and indexes exist.
- No inventory balance mutation happened.
- No formal inventory ledger rows were generated.

## API Smoke After SQL

Run dev profile and verify at least:

- `GET /api/wms/warehouses`
- `GET /api/wms/areas`
- `GET /api/wms/locations`
- `GET /api/wms/inbound-orders`
- `POST /api/wms/warehouses`
- `POST /api/wms/inbound-orders/drafts`
- `POST /api/wms/inbound-orders/{id}/submit`
- `GET /api/srm/dashboard/summary`

Expected:

- T10001 WMS calls succeed.
- T10002 WMS calls return `403`.
- SRM dashboard returns `code=0`.
- No inventory posting occurs.

## Preview Regression

Also run preview profile and confirm it still uses:

- `WmsPreviewReadModelRepository`
- `WmsPreviewBaseDataCommandRepository`
- `WmsPreviewInboundDraftRepository`
- `PreviewMapperFallbackConfig` only under preview profile.
