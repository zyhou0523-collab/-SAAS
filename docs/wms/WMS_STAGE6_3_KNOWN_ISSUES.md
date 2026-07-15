# WMS Stage 6.3 Known Issues

## Current Limitations

- WMS read models use contract/demo data rather than real database mapper queries.
- SQL script `003_wms_stage6_3_read_model_seed.sql` is not yet part of Flyway migration ordering.
- Recommended read indexes are documented in SQL comments and should be converted to reviewed migrations before production.
- Frontend pages are aligned to the API contract but still render static/sample rows in preview mode.
- Mobile WMS remains contract-only.

## SRM Mapper Startup Issue

Stage 6.2 startup failed because:

- `application-preview.yml` excludes `DataSourceAutoConfiguration`.
- `application-preview.yml` excludes `MybatisAutoConfiguration`.
- SRM controllers still instantiate services that require MyBatis mapper beans.

Stage 6.3 handling:

- Added `PreviewMapperFallbackConfig`.
- Active only under `preview` profile.
- Registers empty SRM mapper proxies for startup and WMS smoke testing.
- Does not change SRM controller, service, mapper, SQL or business behavior in `dev/test/prod`.

## Follow-Up

For production-like integration, use `dev` or `test` profile with real MyBatis and database migrations instead of preview mapper fallback.

