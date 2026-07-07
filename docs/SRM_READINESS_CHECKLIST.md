# SRM Readiness Checklist

## 是否可以进入 SRM 正式开发

暂不建议直接进入 SRM 正式后端开发。

## 原因

- Spring Boot 正式后端尚未在当前机器启动验证。
- MySQL schema 和 seed 尚未真实执行验证。
- MyBatis tenant 强隔离尚未落地。
- 正式认证、权限拦截、租户切换仍未完成运行态闭环。

## 可以先做的 SRM 前置设计

- SRM 菜单和页面原型。
- SRM 接口契约设计。
- SRM 表结构草案。
- 供应商、物料、文件、消息、编码规则引用关系设计。
- SRM 与 MDM/WMS/MES 的边界说明。

## 必须先修复的平台基线问题

- 安装并验证 JDK 17、Maven、MySQL、Docker。
- 启动 Spring Boot `dev` profile。
- 执行 MySQL schema/seed。
- 确认正式库命名路线：继续 `platform_*` 或切换到若依兼容 `sys_*`。
- 将预览 Store 查询替换为正式 Service/Mapper 查询。
- 接入正式认证框架。
- 实现 tenant_id SQL 层强制过滤。
- 验证平台超级管理员、租户管理员、普通用户、供应商用户的数据隔离。

## tenant_id 当前状态

- 平台和 MDM schema 已包含 tenant_id 设计。
- MDM 编码唯一性按 `(tenant_id, code)` 设计。
- SRM 后续业务表必须包含 tenant_id。
- 当前 mock-memory 预览可演示租户隔离，但不能作为安全边界。
- `backend/sql/mysql` 已补齐若依兼容 `sys_*` 与 tenant-scoped `mdm_*` SQL 基线，但尚未运行态验证。

## MyBatis tenant 强隔离要求

- 所有业务查询默认追加 `tenant_id = currentTenantId`。
- 平台超级管理员跨租户查询必须显式走特殊路径并记录审计日志。
- 禁止由前端传入 tenant_id 后直接信任。
- 禁止供应商用户跨租户访问主数据和业务单据。

## MySQL 级租户隔离要求

- 业务表必须建立 tenant_id 索引。
- 业务单号唯一约束必须包含 tenant_id。
- 引用 MDM 数据时必须校验同 tenant_id。
- 日志、文件、消息必须记录 tenant_id。

## 认证、权限、租户切换验证要求

- 登录后 token claims 必须包含 tenant_id、user_id、role、data_scope。
- 后端必须从 token 解析租户上下文。
- 生产环境必须关闭请求头租户回退。
- 菜单授权必须同时受角色权限和模块授权控制。
- 租户切换仅允许平台超级管理员使用，并记录日志。
