# Stage Summary

## 当前阶段

供应链 SaaS 平台工程基线阶段。

## 当前可预览状态

- 前端预览地址：`http://127.0.0.1:5188`
- 预览 API：`http://127.0.0.1:8080/api/platform/health`
- 当前数据模式：`mock-memory`
- 当前正式 Spring Boot 后端、MySQL、Docker 仍未在本机完成运行态验证。

## 已具备能力

- 平台菜单、首页、登录页和基础导航框架。
- 租户管理、套餐管理、模块授权预览。
- 用户、组织、角色、菜单、按钮权限和数据权限框架预览。
- 字典管理、编码规则、文件中心、消息中心、操作日志、接口日志预览。
- MDM 主数据页面：供应商、客户、物料/产品、工厂、仓库、库区、库位、单位、条码规则、SN 规则、批次规则。
- Spring Boot 模块化单体后端骨架。
- MySQL schema、seed、migration、rollback 基线。
- 若依兼容 `sys_*` MySQL 基线：`backend/sql/mysql`。
- Docker Compose、Nginx、MySQL init scripts 部署基线。
- token 租户上下文雏形和 tenant_id 数据隔离设计。

## 尚未验证能力

- Spring Boot 正式后端启动。
- MySQL 初始化脚本真实执行。
- MyBatis mapper 与 MySQL 查询联调。
- MyBatis tenant 强隔离拦截。
- Docker Compose 构建和运行。
- Redis、OpenAPI、生产 profile 运行态验证。

## 进入 SRM 前的必要前置条件

- 安装并验证 JDK 17、Maven、MySQL 8、Docker。
- 使用 `dev` profile 启动 Spring Boot。
- 执行 MySQL schema 和 seed 初始化。
- 验证登录、菜单、租户、模块授权、MDM 查询接口。
- 实现正式认证和 tenant_id 强制过滤。
- 禁用生产环境演示账号和请求头租户回退。

## 当前技术栈

- 后端：Spring Boot 3.3.5、Java 17、Maven、多模块单体、MyBatis 预留。
- 前端：轻量原生 HTML/CSS/JavaScript 预览，后续可迁移 Vue3/Vite/Element Plus。
- 数据库：MySQL 8 schema 基线。
- 部署：Docker Compose、Nginx、MySQL、Redis 预留。

## 当前启动方式

前端：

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

正式后端预留：

```powershell
cd backend
mvn -pl platform-bootstrap -am spring-boot:run
```

## 演示账号

统一演示密码：`admin123`

- `superadmin`
- `alpha_admin`
- `alpha_buyer`
- `alpha_warehouse`
- `alpha_supplier`
- `beta_admin`
- `beta_buyer`
- `beta_warehouse`
- `beta_supplier`

## 接口基础路径

- 平台接口基础路径：`/api/platform`
- 健康检查：`GET /api/platform/health`

## 当前数据库状态

当前运行预览使用 `mock-memory`。MySQL schema 和 demo seed 已准备，但当前机器未完成 MySQL 运行态验证。

阶段 4.7 已额外补齐 `backend/sql/mysql`，作为后续若依兼容正式库基线。当前 Docker 初始化仍使用既有 `platform_*` 链路，避免在 mapper/service 未适配前破坏现有后端骨架。

## 当前风险清单

- 正式后端未运行态验证。
- MySQL migration 未运行态验证。
- tenant_id 仍需 MyBatis 拦截器强制执行。
- 正式认证框架未接入。
- Docker Compose 未运行态验证。

## 下一阶段建议

先完成 JDK/Maven/MySQL/Docker 环境验证和正式后端联调，再进入 SRM 正式业务开发。SRM 可先进行接口契约、表结构草案和页面原型设计。
