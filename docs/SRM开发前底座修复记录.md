# SRM开发前底座修复记录

修复日期：2026-07-07

## 本轮已完成

1. 增加统一 API 返回对象雏形：`ApiResult`、`ApiErrorCodes`。
2. 增加全局异常处理雏形：`GlobalExceptionHandler`，覆盖安全异常、参数异常和未知异常。
3. 将 CORS 白名单改为配置化，支持通过 `PLATFORM_CORS_ALLOWED_ORIGINS` 调整。
4. 增加 `application-dev.yml`、`application-test.yml`、`application-prod.yml`，预留数据库、文件目录、日志目录和生产安全配置。
5. 增加数据库 migration 目录说明，明确后续版本化 SQL 规范。
6. 增加 Node 预览 API：`frontend/scripts/preview-api.mjs`，用于 Java/Maven 不可用时验证 `/api/platform` 只读接口。
7. 增加 Docker 部署骨架：后端 Dockerfile、前端 Dockerfile、`deploy/docker-compose.yml`、`deploy/nginx.conf`。
8. 增加 `.env.example`。
9. 重写根 README，修复乱码并补充真实后端、前端预览、预览 API、Docker 和 SRM 开发门禁说明。
10. 增加后端 HMAC token 雏形：`PlatformTokenService`。
11. `TenantContextFilter` 已改为优先解析 `Authorization: Bearer <token>`，仅在没有 token 时回退演示请求头。
12. `FoundationDemoDataStore.login` 已改为签发平台 token。
13. 增加平台 foundation schema migration：`V202607071200__platform_foundation_schema.sql`。
14. 增加《后端租户隔离与数据访问约束》。
15. 预览 API 已支持登录后通过 Bearer token 访问菜单和 MDM 数据。
16. 前端健康检查地址改为 `http://127.0.0.1:8080/api/platform/health`，匹配当前预览 API 监听地址。
17. 已创建阶段 4/平台底座基线提交：`91b6b07 chore: establish supply chain SaaS platform baseline`。

## 仍未完成

| 优先级 | 问题 | 原因/说明 |
| --- | --- | --- |
| P0 | Spring Boot 后端实际启动 | 当前机器仍未安装或未配置 JDK 17/Maven |
| P0 | MySQL 实际联调 | 当前后端尚未接入 JDBC/MyBatis，SQL 仍是设计脚本 |
| P0 | 正式认证与 token 租户上下文 | 已补 HMAC token 雏形；仍未引入 Spring Security/Sa-Token，前端正式登录仍待切换为后端登录接口 |
| P0 | SQL 层 tenant_id 强隔离 | 需在 MyBatis/MyBatis-Plus 或 repository 层落地 |
| P1 | Vue3/RuoYi 风格正式前端 | 当前仍是轻量预览前端 |
| P1 | Docker 镜像构建验证 | 需要本机 Docker 和网络/依赖缓存支持 |

## 使用方式

前端预览：

```powershell
cd frontend
$env:PORT='5188'
npm run dev
```

预览 API：

```powershell
cd frontend
$env:API_PORT='8080'
npm run api
```

健康检查：

```text
GET http://127.0.0.1:8080/api/platform/health
```

前端页面健康卡片已使用同一地址，避免 `localhost` 在部分 Windows 环境解析到 IPv6 后无法连接当前 `127.0.0.1` 监听服务。

预览 token 链路验证：

```powershell
node -e "const main=async()=>{const login=await fetch('http://127.0.0.1:8080/api/platform/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:'alpha_warehouse',password:'admin123'})}).then(r=>r.json());const menus=await fetch('http://127.0.0.1:8080/api/platform/menus',{headers:{Authorization:'Bearer '+login.data.token}}).then(r=>r.json());console.log(menus.data.map(m=>m.id));};main();"
```

## 结论

本轮修复提升了平台底座的可检查性、部署骨架、接口规范、token 租户上下文和数据库基线能力，但还没有替代正式 Spring Boot 后端。进入 SRM 正式业务开发前，仍需先完成 JDK/Maven 环境、MySQL 联调、正式安全框架、SQL 层租户强隔离和 MDM 正式 API。
