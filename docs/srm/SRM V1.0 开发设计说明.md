# SRM V1.0 开发设计说明

制定日期：2026-07-07

## 模块定位

SRM V1.0 是供应链 SaaS 平台中的 `module-srm` 业务模块，不作为独立项目建设。SRM 负责供应商协同过程，包括供应商准入、寻源询价、报价、采购订单确认、送货协同、收货结果协同、对账开票和供应商门户。

SRM 必须运行在平台统一底座之上：

- 统一登录、租户、用户、组织、角色、菜单、按钮权限和数据权限。
- 统一模块授权、字典、编码规则、文件中心、消息中心、操作日志、接口日志。
- 统一引用 MDM 供应商、物料、单位、工厂、仓库、库位等主数据。
- 统一遵守 `tenant_id` 多租户隔离。

SRM 不重复建设：

- 不建设独立登录。
- 不建设独立租户体系。
- 不建设独立用户和角色体系。
- 不建设独立供应商主数据。
- 不建设独立物料主数据。
- 不直接迁移或改写 WMS、OA。

## 双轨开发定位

### Preview Mode

用于页面评审和业务演示：

- SRM 菜单、路由、页面、按钮、状态流可展示。
- 使用 mock-memory 或 preview API。
- 可在当前 Codex 环境中启动 WEB 预览。
- 不依赖 JDK、Maven、MySQL、Docker。
- mock 数据必须按 `tenant_id` 和 `supplier_id` 演示隔离。

### Real Backend Mode

用于后续真实部署和商业交付：

- 真实后端在 `backend/module-srm` 中建设。
- 接口路径统一为 `/api/srm/**`。
- 表统一使用 `srm_*` 前缀。
- 每张租户业务表必须包含 `tenant_id`。
- 供应商门户接口必须追加 `supplier_id` 隔离。
- Controller、Service、Mapper、Entity 分层必须清晰。

## V1.0 功能范围

V1.0 覆盖以下业务域：

| 业务域 | 范围 | 说明 |
| --- | --- | --- |
| SRM 工作台 | 待办、预警、关键指标 | 汇总待确认订单、待报价、待送货、待对账 |
| 供应商管理 | 档案、准入、资质、供应商用户绑定 | 档案引用 MDM 供应商，SRM 维护协同扩展信息 |
| 寻源询价 | 询价单、报价单、价格对比 | 支持采购发起询价、供应商门户报价 |
| 采购协同 | 采购订单、订单确认、变更记录 | 采购订单可来自 ERP 或平台录入 |
| 送货协同 | 送货单、WMS 同步记录 | 送货单后续推送 WMS 生成入库/收货任务 |
| 收货协同 | 收货结果、收货异常 | 接收 WMS 回传或人工维护结果 |
| 对账开票 | 对账单、发票登记 | 以收货结果为依据生成对账 |
| 供应商门户 | 供应商用户自助 | 供应商只能访问绑定 supplier_id 的数据 |
| SRM 设置 | 字典、编码、门户配置 | 复用平台字典和编码规则，不另建底座能力 |

## 模块边界

SRM 自己维护协同过程数据，例如询价、报价、订单确认、送货、对账。SRM 不维护稳定主数据本体，供应商、物料、工厂、仓库、库位、单位必须引用 MDM。

SRM 与 WMS 的边界：

- SRM 负责供应商送货预约和送货通知。
- WMS 负责实际收货、质检结果接收、上架、库存和库内作业。
- SRM 接收或查询 WMS 同步状态、收货结果和异常。
- 当前只做预留设计，不迁移 WMS，不联调真实 WMS。

SRM 与 OA 的边界：

- SRM 可预留审批状态和审批单号字段。
- OA 流程不在本轮迁移。
- 后续通过接口或集成中心对接审批结果。

## 工程位置

后端：

```text
backend/module-srm/
  src/main/java/com/supplychain/saas/module/srm/
    api/
    application/
    domain/
    infrastructure/
```

前端：

```text
frontend/src/config/menu.js
frontend/src/config/routes.js
frontend/src/pages/srm/
frontend/src/mock/srm-data.js
frontend/scripts/preview-api.mjs
```

SQL：

```text
backend/sql/srm/
  001_schema.sql
  002_init_data.sql
  003_demo_data.sql
  migration/
  rollback/
  README.md
```

## 统一复用平台能力

| 平台能力 | SRM 使用方式 |
| --- | --- |
| 租户管理 | 所有 SRM 数据按 `tenant_id` 隔离 |
| 用户与组织 | 采购员、采购经理、仓管员、财务、供应商用户来自平台用户 |
| 角色与菜单 | SRM 菜单和按钮纳入平台 RBAC |
| 模块授权 | 租户未开通 SRM 时隐藏 SRM 菜单并拒绝接口访问 |
| 字典管理 | SRM 状态、单据类型、供应商等级等可纳入平台字典 |
| 编码规则 | 询价单、报价单、采购订单、送货单、对账单、发票登记号按租户配置 |
| 文件中心 | 资质证书、报价附件、送货附件、发票附件引用平台文件 |
| 消息中心 | 待报价、待确认、送货异常、对账待确认生成站内通知 |
| 操作日志 | 关键动作写入操作日志 |
| 接口日志 | ERP、WMS、SAP、第三方同步写入接口日志 |
| MDM | 供应商、物料、单位、工厂、仓库、库位统一引用 MDM |

## 关键约束

- 所有 SRM 表使用 `srm_*` 前缀。
- 所有 SRM 租户业务表包含 `tenant_id`。
- 单号唯一性按租户内唯一，例如 `(tenant_id, po_no, del_flag)`。
- 供应商门户按 `tenant_id + supplier_id` 双重隔离。
- 后端不得信任前端传入的 `tenant_id`。
- 后端不得仅依赖前端过滤供应商数据。
- Preview API 与真实后端必须共用 `/api/srm/**` 契约。

## 本轮不开发内容

本轮仅产出 SRM 开发前设计和任务拆解，不开发完整 SRM 业务功能，不修改平台底座代码，不迁移 WMS，不迁移 OA，不执行真实 Spring Boot/MySQL/Docker 联调。

## 进入开发的建议

下一步建议进入 SRM 预览版一期：

1. 先落菜单、路由和占位页面。
2. 同步设计 `/api/srm/**` preview API。
3. 同步生成 `module-srm` 后端骨架。
4. 同步生成 `backend/sql/srm` SQL 草案。
5. 完成 Preview Mode 验收后，再准备 Real Backend Mode 运行态验证。
