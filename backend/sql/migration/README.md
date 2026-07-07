# Database Migration Plan

This directory is reserved for versioned database migrations.

Recommended order before SRM development:

1. Execute schema scripts before demo data.
2. Keep demo data in `backend/sql/seed` or the existing `platform-*-demo*.sql` files; never auto-load demo data in production.
3. Every business table must include `tenant_id`.
4. Every update/delete migration must be reversible in `backend/sql/rollback`.
5. Use `deploy/mysql-init` for Docker first-run database initialization.

Current reference SQL:

- `V202607071200__platform_foundation_schema.sql`
- `V202607071300__platform_permission_relations.sql`
- `../schema/001_platform_mysql_schema.sql`
- `../seed/001_platform_demo_data.sql`
- `../rollback/R202607071300__platform_permission_relations_rollback.sql`
- `../platform-foundation-demo.sql`
- `../platform-mdm-schema.sql`
- `../platform-mdm-demo-data.sql`
