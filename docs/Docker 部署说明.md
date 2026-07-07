# Docker 部署说明

## 文件清单

```text
deploy/docker-compose.yml
deploy/nginx.conf
deploy/mysql-init/01_schema.sql
deploy/mysql-init/02_demo_data.sql
backend/Dockerfile
frontend/Dockerfile
.env.example
```

## 启动步骤

```powershell
cd C:\Users\80015587\Documents\SRM\supply-chain-saas-platform
Copy-Item .env.example .env
cd deploy
docker compose --env-file ..\.env up --build
```

启动后访问：

```text
http://127.0.0.1:8088
```

后端 API：

```text
http://127.0.0.1:8080/api/platform/health
```

## 初始化机制

`docker-compose.yml` 将：

- `backend/sql` 挂载到 MySQL 容器 `/sql`。
- `deploy/mysql-init` 挂载到 `/docker-entrypoint-initdb.d`。
- `01_schema.sql` 先执行建表。
- `02_demo_data.sql` 后执行演示数据。

MySQL 官方镜像只在数据卷首次为空时执行初始化脚本。如果 `mysql-data` 已存在，修改 SQL 后不会自动重跑。

## 前端 API 地址

本地源码 `frontend/env.js` 使用：

```javascript
window.__PLATFORM_API_BASE_URL__ = 'http://127.0.0.1:8080/api/platform';
```

前端 Docker 镜像会覆盖为：

```javascript
window.__PLATFORM_API_BASE_URL__ = '/api/platform';
```

Nginx 会将 `/api/` 代理到后端容器。

## 当前限制

当前环境未安装 Docker，尚未验证：

- 镜像构建。
- MySQL 初始化脚本执行。
- Spring Boot 容器启动。
- 前端容器访问后端容器。
- Nginx 代理链路。
