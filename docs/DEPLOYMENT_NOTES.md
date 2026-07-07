# Deployment Notes

## 本地启动说明

当前推荐先启动前端预览和 Node 预览 API，确认平台底座页面。

## 前端启动

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform\frontend
$env:PORT='5188'
npm run dev
```

访问：

```text
http://127.0.0.1:5188
```

## 预览 API 启动

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform\frontend
$env:API_PORT='8080'
npm run api
```

健康检查：

```text
http://127.0.0.1:8080/api/platform/health
```

## 后端启动

无数据库 preview profile：

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform\backend
mvn -pl platform-bootstrap -am spring-boot:run
```

MySQL dev profile：

```powershell
$env:SPRING_PROFILES_ACTIVE='dev'
$env:PLATFORM_DB_PASSWORD='change-me-local'
mvn -pl platform-bootstrap -am spring-boot:run
```

当前机器未识别 `java` 和 `mvn`，所以尚未完成正式后端启动验证。

## MySQL 初始化

```sql
SOURCE backend/sql/schema/001_platform_mysql_schema.sql;
SOURCE backend/sql/seed/001_platform_demo_data.sql;
```

当前机器未识别 `mysql`，所以尚未完成真实数据库初始化验证。

若选择若依兼容 `sys_*` 命名基线，使用：

```sql
SOURCE backend/sql/mysql/001_schema.sql;
SOURCE backend/sql/mysql/002_init_data.sql;
SOURCE backend/sql/mysql/003_demo_data.sql;
```

注意：当前 Spring Boot 骨架仍以既有 `platform_*` baseline 为主，切换到 `sys_*` 前必须完成 mapper/service 适配和 MySQL 联调。

## Docker Compose

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform\deploy
docker compose --env-file ..\.env up --build
```

当前机器未识别 `docker`，所以尚未完成容器运行验证。

## 当前已具备配置

- `.env.example`
- `backend/Dockerfile`
- `frontend/Dockerfile`
- `deploy/docker-compose.yml`
- `deploy/nginx.conf`
- `deploy/mysql-init/01_schema.sql`
- `deploy/mysql-init/02_demo_data.sql`
- `backend/sql/mysql/001_schema.sql`
- `backend/sql/mysql/002_init_data.sql`
- `backend/sql/mysql/003_demo_data.sql`
- `application-preview.yml`
- `application-dev.yml`
- `application-test.yml`
- `application-prod.yml`

## 当前未验证项

- Spring Boot 启动。
- MySQL schema/seed 执行。
- `platform_*` 与 `sys_*` 命名路线最终选择。
- Docker 镜像构建。
- Nginx 到后端代理。
- Redis 连接。
- OpenAPI 页面访问。

## 正式部署前检查清单

- 替换所有 `change-me-*` 占位值。
- 生产环境禁用演示账号。
- 生产环境启用正式认证。
- 校验 tenant_id 拦截器。
- 配置数据库备份和日志轮转。
- 配置 HTTPS。
- 确认 `.env` 不进入 Git。
