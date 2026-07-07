# Supply Chain SaaS Platform

Manufacturing supply chain SaaS platform foundation. The project currently focuses on the platform skeleton and shared foundation capabilities for future SRM, WMS, MES, QMS, EAM, reporting, integration center, and AI assistant modules.

## Current Scope

- Modular-monolith backend skeleton based on Spring Boot 3.3.x and Java 17.
- Backend profiles separated into preview, dev, test, and prod.
- Platform modules reserved for tenant, auth, permission, MDM, file, message, integration, and report capabilities.
- Business modules reserved for SRM, WMS, and MES.
- Lightweight frontend preview for menu, tenant authorization, permission scope, and MDM page review.
- Preview API for local checks when Java/Maven are not installed.
- MySQL schema/seed/migration/rollback baseline for platform foundation and MDM.
- Deployment skeleton for Docker Compose, Nginx, MySQL init scripts, Redis, and environment variables.

## Directory

```text
supply-chain-saas-platform/
  backend/                 Maven multi-module backend
  frontend/                Lightweight web preview and preview API
  deploy/                  Docker Compose, Nginx, and MySQL initialization
  docs/                    Architecture, planning, and inspection reports
```

## Backend

Required for the real Spring Boot backend:

- JDK 17+
- Maven 3.8+
- MySQL 8 when database integration is enabled

Preview profile without database:

```powershell
cd backend
mvn -pl platform-bootstrap -am spring-boot:run
```

MySQL dev profile:

```powershell
cd backend
$env:SPRING_PROFILES_ACTIVE='dev'
mvn -pl platform-bootstrap -am spring-boot:run
```

Health check:

```text
GET http://localhost:8080/api/platform/health
```

The current machine used during inspection does not have `java` or `mvn` in PATH, so the real backend still requires environment setup before it can be launched.

OpenAPI placeholders:

```text
GET http://localhost:8080/api/platform/v3/api-docs
GET http://localhost:8080/api/platform/swagger-ui.html
```

## Frontend Preview

The frontend preview has no third-party npm dependencies.

```powershell
cd frontend
$env:PORT='5188'
npm run dev
```

Open:

```text
http://127.0.0.1:5188
```

Local API base is configured in `frontend/env.js`. Docker/Nginx overrides it to `/api/platform`.

## Preview API

When Java/Maven are not available, use the Node-based preview API for local validation of health, login, tenant, module, permission, and MDM read endpoints.

```powershell
cd frontend
$env:API_PORT='8080'
npm run api
```

Preview health:

```text
GET http://127.0.0.1:8080/api/platform/health
```

This preview API is only for platform foundation review. It is not a replacement for the Spring Boot backend.

## Demo Accounts

Password: `admin123`

| Account | Role | Tenant |
| --- | --- | --- |
| `superadmin` | Platform super administrator | PLATFORM |
| `alpha_admin` | Tenant administrator | ALPHA |
| `alpha_buyer` | Buyer | ALPHA |
| `alpha_warehouse` | Warehouse user | ALPHA |
| `alpha_supplier` | Supplier user | ALPHA |
| `beta_admin` | Tenant administrator | BETA |
| `beta_buyer` | Buyer | BETA |
| `beta_warehouse` | Warehouse user | BETA |
| `beta_supplier` | Supplier user | BETA |

## Database SQL

Schema and demo data are split under `backend/sql`:

- `schema/001_platform_mysql_schema.sql`
- `seed/001_platform_demo_data.sql`
- `migration/V202607071200__platform_foundation_schema.sql`
- `migration/V202607071300__platform_permission_relations.sql`
- `rollback/R202607071300__platform_permission_relations_rollback.sql`
- `platform-mdm-schema.sql`
- `platform-mdm-demo-data.sql`
- `mysql/001_schema.sql` RuoYi-compatible `sys_*` and tenant-scoped `mdm_*` baseline
- `mysql/002_init_data.sql` RuoYi-compatible platform initialization data
- `mysql/003_demo_data.sql` RuoYi-compatible demo tenants, users, roles, and MDM data

The current backend skeleton still uses the existing `platform_*` baseline. Do not switch runtime initialization to `backend/sql/mysql` until mapper/service naming is aligned and verified against MySQL.

## Docker Skeleton

The Docker files are prepared as a deployment skeleton. They still require JDK/Maven dependency downloads and database integration validation.

```powershell
cd deploy
docker compose up --build
```

MySQL first-run initialization uses `deploy/mysql-init/01_schema.sql` and `deploy/mysql-init/02_demo_data.sql`.

## SRM Development Gate

Before formal SRM development, finish these foundation tasks:

1. Install and verify JDK 17 and Maven.
2. Start the Spring Boot backend successfully.
3. Connect MySQL and execute versioned migrations.
4. Implement formal authentication and token-based tenant context.
5. Enforce tenant isolation in backend data access.
6. Provide formal MDM APIs for SRM/WMS/MES references.
7. Verify Docker Compose and MySQL initialization.
