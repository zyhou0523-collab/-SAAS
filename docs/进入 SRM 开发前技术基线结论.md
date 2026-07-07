# 进入 SRM 开发前技术基线结论

结论日期：2026-07-07

## 是否可以进入 SRM

不建议立即进入 SRM 正式业务开发。

可以继续做 SRM 方案设计、菜单原型和接口契约设计，但不建议开始采购订单、送货单、报价、对账开票等正式业务实现。

## 已具备的基线

- 前端 WEB 预览可用。
- Node 预览 API 可用。
- Spring Boot 多模块后端骨架存在。
- MySQL schema、seed、migration、rollback 基线已补齐。
- tenant_id 表结构方案可支撑 SRM。
- Docker/Nginx/Compose 部署基线已补齐。
- mock-memory 预览能力未被破坏。

## 必须先完成的 P0

| 编号 | 内容 | 原因 |
| --- | --- | --- |
| P0-01 | 安装并验证 JDK 17、Maven | Spring Boot 后端必须可启动 |
| P0-02 | 安装并验证 MySQL 8 | schema/seed/migration 必须执行 |
| P0-03 | 启动 Spring Boot dev profile | 验证正式健康检查、登录、菜单、租户、MDM API |
| P0-04 | 接入正式认证 | 生产不能依赖 demo Store 或请求头租户 |
| P0-05 | 实现 MyBatis tenant 拦截 | 防止 SRM 业务数据跨租户泄露 |
| P0-06 | 验证 Docker Compose | 商用交付需要可部署基线 |

## 可以作为 SRM 前置输入的内容

- SRM 表必须全部包含 `tenant_id`。
- SRM 单号必须按租户唯一。
- SRM 引用供应商、物料、文件、消息、日志时必须校验同租户。
- SRM 菜单继续使用平台模块授权和角色菜单授权。
- SRM 不直接访问旧 WMS 表，应通过 MDM 统一主数据。

## 最终判断

当前项目已经从“纯 mock 预览”推进到“具备正式后端、数据库、部署基线的预开发状态”。但由于正式后端和真实数据库未运行态验证，SRM 正式开发仍需等待 P0 项通过后再启动。

## 2026-07-07 继续检查结论

新增若依兼容 `sys_*` 数据库基线后，项目已具备进入 SRM 建模前的数据库蓝图，但仍不建议直接进入 SRM 正式后端开发。原因是：

- 当前 Spring Boot mapper/service 尚未确认使用 `sys_*` 还是继续使用 `platform_*` 命名。
- `backend/sql/mysql` 尚未在 MySQL 中执行验证。
- Docker Compose 仍保留当前 `platform_*` 初始化链路，避免破坏既有预览和后端骨架。
- tenant_id 强隔离仍停留在结构与设计层，未完成 MyBatis 拦截器运行态验证。

允许进入的 SRM 工作范围：

- SRM 领域模型、表结构草案、接口契约、页面原型、菜单占位完善。
- SRM 对 MDM、文件中心、消息中心、编码规则、操作日志的依赖边界设计。

暂不允许进入的 SRM 工作范围：

- 采购订单、送货单、报价、对账开票等业务闭环实现。
- 依赖未验证 MySQL tenant 强隔离的正式后端写接口。
