# SaaS 平台底座设计说明

## 1. 建设目标

本轮建设供应链 SaaS 平台底座能力，为后续 SRM、WMS、MES、QMS、EAM、数据看板、AI 助手等模块提供统一支撑。

底座能力不直接实现业务闭环，而是提供跨模块复用能力：

- 租户管理
- 套餐管理
- 模块授权
- 用户、组织、角色、菜单、按钮权限、数据权限
- tenant_id 识别和租户数据隔离
- 字典管理
- 编码规则管理
- 文件中心
- 消息中心
- 操作日志和接口日志

## 2. 当前实现范围

后端位于：

```text
backend/platform-bootstrap/src/main/java/com/supplychain/saas/platform/bootstrap/foundation/
```

当前采用内存演示数据，提供可运行的 API 形态和数据模型。后续接入数据库时，可将 `FoundationDemoDataStore` 替换为 Repository/Mapper 实现。

前端位于：

```text
frontend/src/mock/foundation-data.js
frontend/src/config/menu.js
frontend/src/pages/placeholders.js
frontend/src/main.js
```

前端支持演示账号登录、按租户授权模块过滤菜单、按角色过滤菜单、按 tenant_id 展示隔离后的数据。

演示数据 SQL 位于：

```text
backend/sql/platform-foundation-demo.sql
```

## 3. 后端 API 规划

| 能力 | API |
| --- | --- |
| 登录 | `POST /api/platform/auth/login` |
| 演示账号 | `GET /api/platform/foundation/demo-logins` |
| 隔离预览 | `GET /api/platform/foundation/isolation-preview/{username}` |
| 租户列表 | `GET /api/platform/tenants` |
| 新增租户 | `POST /api/platform/tenants` |
| 查看租户 | `GET /api/platform/tenants/{tenantId}` |
| 编辑租户 | `PUT /api/platform/tenants/{tenantId}` |
| 启用租户 | `PATCH /api/platform/tenants/{tenantId}/enable` |
| 停用租户 | `PATCH /api/platform/tenants/{tenantId}/disable` |
| 套餐列表 | `GET /api/platform/packages` |
| 模块目录 | `GET /api/platform/modules` |
| 租户模块授权 | `GET /api/platform/tenants/{tenantId}/modules` |
| 修改模块授权 | `PUT /api/platform/tenants/{tenantId}/modules/{moduleCode}` |
| 用户 | `GET /api/platform/users` |
| 组织 | `GET /api/platform/organizations` |
| 角色 | `GET /api/platform/roles` |
| 菜单 | `GET /api/platform/menus` |
| 按钮权限 | `GET /api/platform/permissions/buttons` |
| 数据权限 | `GET /api/platform/permissions/data-scopes` |
| 字典类型 | `GET /api/platform/dict/types` |
| 字典项 | `GET /api/platform/dict/items` |
| 编码规则 | `GET /api/platform/coding-rules` |
| 文件中心 | `GET /api/platform/files` |
| 消息中心 | `GET /api/platform/messages` |
| 操作日志 | `GET /api/platform/logs/operations` |
| 接口日志 | `GET /api/platform/logs/integrations` |

## 4. 模块复用原则

- SRM、WMS、MES 等业务模块必须复用底座的租户、权限、字典、编码、文件、消息和日志能力。
- 平台底座只维护通用能力，不把 SRM/WMS/MES 的业务流程写死在底座中。
- 底座可以维护模块编码、模块授权和菜单入口，但不维护业务模块内部单据状态机。
- 后续新增 QMS、EAM、AI 助手时，只需要新增模块目录、菜单权限和授权记录。

## 5. 后续演进

第一阶段继续使用模块化单体。

第二阶段接入数据库、统一认证、缓存、MyBatis/JPA、统一异常和审计。

第三阶段将租户中心、权限中心、文件中心、消息中心、集成中心等按边界独立为微服务。

