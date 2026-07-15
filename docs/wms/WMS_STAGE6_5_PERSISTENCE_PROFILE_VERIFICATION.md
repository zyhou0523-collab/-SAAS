# WMS Stage 6.5 Persistence Profile Verification

## Preview Profile

Preview profile excludes datasource and MyBatis auto-configuration through `application-preview.yml`.

WMS profile beans:

- `WmsPreviewReadModelRepository`
- `WmsPreviewBaseDataCommandRepository`
- `WmsPreviewInboundDraftRepository`

Preview smoke passed for WMS read APIs, base-data commands, inbound draft commands and SRM adapter preview.

## Real Profiles

Real profiles use `dev`, `test`, and `prod`.

WMS profile beans:

- `WmsPersistenceReadModelRepository`
- `WmsPersistenceBaseDataCommandRepository`
- `WmsPersistenceInboundDraftRepository`
- MyBatis mappers under `com.supplychain.saas.module.wms.mapper`

`PreviewMapperFallbackConfig` remains `@Profile("preview")`, so real profiles do not depend on preview fallback.

## Dev Profile Runtime Result

Command:

```bash
java -jar backend/platform-bootstrap/target/platform-bootstrap-0.1.0-SNAPSHOT.jar --spring.profiles.active=dev
```

Result:

- Dev profile started successfully on port 8080 with profile `dev`.
- Calling `GET /api/wms/warehouses` returned HTTP 500 after `HikariPool-1 - Starting...`.
- Calling `POST /api/wms/warehouses` returned HTTP 500 after the same MySQL pool initialization path.

Interpretation:

- The WMS real profile path reached MySQL datasource initialization.
- The failure is consistent with local MySQL credential rejection recorded in the MySQL integration report.
- This is an environment/database credential blocker, not preview fallback usage.
