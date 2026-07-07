# 当前 SaaS 平台技术栈识别表

检查日期：2026-07-07  
检查范围：`supply-chain-saas-platform` 主工程、前端、后端、SQL、docs，以及可访问的 WMS 参考工程。  
结论摘要：当前平台是“Spring Boot 多模块骨架 + 原生 JS 前端预览 + SQL 设计脚本”的阶段性底座，不是若依/RuoYi 工程，也未接入生产级安全、持久层、部署和代码生成能力。

## 1. 识别表

| 检查项 | 当前识别结果 | 证据或说明 | 评估 |
| --- | --- | --- | --- |
| 后端语言 | Java | `backend/pom.xml` 配置 `java.version=17` | 适合企业级后端 |
| 后端框架 | Spring Boot 3.3.5 | 父 POM 为 `spring-boot-starter-parent 3.3.5` | 与 WMS 当前 Spring Boot 版本一致 |
| 工程形态 | Maven 多模块、模块化单体 | `platform-common`、`platform-auth`、`platform-tenant`、`module-srm`、`module-wms` 等模块 | 方向合理 |
| 是否若依/RuoYi | 否 | 代码依赖中未发现 RuoYi 包、若依 generator、若依 common 模块 | 只是“若依风格预留” |
| Spring Security | 未接入 | 未发现 security starter 或配置 | P0/P1 风险 |
| Sa-Token/Shiro/JWT | 未接入 | 未发现相关依赖 | 需要选型 |
| 持久层 | 未接入 MyBatis/MyBatis-Plus/JPA | 当前为内存 demo store + SQL 脚本 | 不能支撑正式业务 |
| 数据库 | SQL 设计偏 MySQL 8 | `platform-mdm-schema.sql` 标注 MySQL 8 compatible | 未接入运行时 datasource |
| Redis | 未使用 | 未发现 Redis 依赖和配置 | 后续缓存、会话、限流需补 |
| 前端语言/框架 | 原生 JavaScript + 静态 Node 预览服务 | `frontend/package.json` 无 Vue/React 依赖 | 仅适合预览，不适合长期产品化 |
| Vue2/Vue3 | 当前不是 Vue 工程 | 只有 `src/main.js`、`config/menu.js` 等 | 建议升级 Vue3 |
| UI 框架 | 未接入 Element UI/Element Plus | 无相关依赖 | 与若依前端融合前需改造 |
| 前端路由 | Hash 路由 + 本地 route config | `frontend/src/config/routes.js` | 可演示，不是生产路由体系 |
| 菜单权限 | 前端 mock + 后端 demo store 均有逻辑 | 角色、模块授权影响菜单展示 | 需要后端正式化 |
| 按钮权限 | 仅有基础权限点数据/说明 | 未形成按钮级 UI/接口校验闭环 | 需补 |
| 数据权限 | 有 `TenantContext` 与 demo 过滤 | 依赖请求头识别租户 | 需升级为 token/网关注入 + SQL 拦截 |
| Nginx | 未发现 | 无 nginx 配置文件 | 部署缺口 |
| Docker | 未发现 | 无 Dockerfile/docker-compose | 部署缺口 |
| 环境变量配置 | 基本未形成 | 后端只有 `application.yml`，无 dev/prod/test profile | 部署缺口 |
| 日志 | 有操作日志/接口日志演示数据 | `FoundationDemoDataStore`、SQL seed | 不是生产审计 |
| 异常处理 | 未发现统一异常处理 | Controller 多返回原始对象/List | 需统一 |
| 统一返回结构 | 未统一 | 多个接口直接返回 List/record | 需统一 `code/message/data` |
| 代码生成器 | 未发现 | 未发现 generator 模块 | 若走若依路线需补 |
| API 文档 | 未发现平台 Swagger/OpenAPI | WMS 有 springdoc，平台没有 | 需补 |
| 数据库迁移 | 未发现 Flyway/Liquibase | 只有 SQL 脚本 | 需补 migration 规范 |

## 2. 与 WMS 技术栈对比

| 项目 | 当前平台 | 已有 WMS |
| --- | --- | --- |
| 后端 | Spring Boot 3.3.5、Java 17、仅 web starter | Spring Boot 3.3.5、Java 17、Spring JDBC、MySQL、Validation、springdoc |
| 前端 | 原生 JS 预览 | Vue3、Vite、Element Plus、Pinia、Vue Router、Axios |
| 数据库 | MySQL 8 风格 SQL，未接 datasource | MySQL，已配置 datasource |
| 部署 | 未形成 | 有环境变量化 DB/CORS 配置，但未确认完整容器化 |

结论：后端版本方向兼容，前端当前平台落后于 WMS，应以 Vue3 + Vite + Element Plus/RuoYi 风格作为平台正式前端路线。

## 3. 关键判断

1. 当前平台适合作为供应链 SaaS 主工程骨架继续演进，但不是可商用底座。
2. 当前平台尚未具备若依系统融合所需的正式权限、菜单、字典、代码生成和前端工程基础。
3. 进入 SRM 前，应至少完成后端可启动、数据库可连接、统一认证、多租户拦截、接口规范和正式前端路线确认。
