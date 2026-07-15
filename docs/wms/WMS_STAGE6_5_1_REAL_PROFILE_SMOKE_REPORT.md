# WMS Stage 6.5.1 Real Profile Smoke Report

## Preview Profile

Preview profile remains independent from MySQL:

- `WmsPreviewReadModelRepository`
- `WmsPreviewBaseDataCommandRepository`
- `WmsPreviewInboundDraftRepository`
- `PreviewMapperFallbackConfig` is still `@Profile("preview")`

Stage 6.5.1 preview smoke was executed on 2026-07-15 with the packaged
`platform-bootstrap` jar and `--spring.profiles.active=preview`.

| Smoke item | Result |
| --- | --- |
| `GET /api/wms/module-license/current`, `X-Tenant-Id: T10001` | Passed, WMS module enabled |
| `POST /api/wms/warehouses`, `X-Tenant-Id: T10001` | Passed, returned `repositoryMode=PREVIEW_MEMORY_COMMANDS` |
| `POST /api/wms/warehouses`, `X-Tenant-Id: T10002` | Passed, rejected with `code=403` |
| `GET /api/srm/dashboard/summary`, `X-Tenant-Id: T10001` | Passed |
| Inventory mutation check | Passed, WMS command response states `inventoryMutation=disabled` |

## Real Dev Profile

Dev profile uses:

- `WmsPersistenceReadModelRepository`
- `WmsPersistenceBaseDataCommandRepository`
- `WmsPersistenceInboundDraftRepository`
- MyBatis mapper scan under `@Profile({"dev", "test", "prod"})`

Stage 6.5 dev profile started and initialized the web application. Calls to WMS read/write APIs reached Hikari/MySQL initialization and returned HTTP 500 because local MySQL credentials were rejected.

## Smoke Status

| Smoke item | Result |
| --- | --- |
| dev profile starts | Reached HTTP runtime in Stage 6.5 verification |
| `GET /api/wms/warehouses` | Blocked by MySQL authentication |
| `POST /api/wms/warehouses` | Blocked by MySQL authentication |
| `POST /api/wms/inbound-orders/drafts` | Not executed against real DB due to credential blocker |
| `POST /api/wms/inbound-orders/{id}/submit` | Not executed against real DB due to credential blocker |
| `GET /api/srm/dashboard/summary` | Preview smoke passed; real DB smoke pending credential repair |

## Interpretation

The real profile wiring points to MySQL persistence. The remaining blocker is local database authentication, not WMS preview fallback.

After credentials are repaired, run real profile smoke with:

```powershell
$env:SPRING_PROFILES_ACTIVE='dev'
$env:PLATFORM_DB_URL='jdbc:mysql://127.0.0.1:3306/supply_chain_saas_dev?useUnicode=true&characterEncoding=UTF-8&connectionCollation=utf8mb4_0900_ai_ci&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true&useSSL=false'
$env:PLATFORM_DB_USER='supply_dev'
$env:PLATFORM_DB_PASSWORD='<local-password-not-committed>'
java -jar backend/platform-bootstrap/target/platform-bootstrap-0.1.0-SNAPSHOT.jar
```
