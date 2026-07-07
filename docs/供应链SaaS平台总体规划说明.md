# 供应链 SaaS 平台总体规划说明

## 1. 平台定位

供应链 SaaS 平台面向制造企业供应链数字化协同，目标是建设一套可商业化交付、可租户化运营、可模块化扩展的统一平台。

平台未来承载 SRM、WMS、MES、QMS、EAM、数据看板和 AI 助手等能力。本轮仅建设主工程骨架，优先保证工程边界、启动方式、菜单规划和后续扩展路径清晰。

当前新平台与旧 WMS 项目并行存在。新平台的 `module-wms` 是 SaaS 主工程内的新业务边界，不直接混入旧 WMS 代码，后续可通过集成、迁移或重构方式逐步衔接。

## 2. 目标客户

- 中大型离散制造企业：需要供应商协同、仓储、生产、质量、设备和经营看板一体化。
- 成长型制造企业：希望用 SaaS 模式快速上线 SRM/WMS/MES 的核心能力。
- 多工厂、多法人、多仓网络企业：需要租户隔离、组织隔离、数据权限和统一主数据治理。
- 供应链生态型客户：需要供应商门户、外部协同、开放 API 和多系统集成。

## 3. 核心模块

| 模块 | 定位 |
| --- | --- |
| platform-common | 公共内核、通用约定、基础响应、异常、工具和共享模型 |
| platform-auth | 登录认证、Token 生命周期、第三方身份源接入 |
| platform-tenant | 租户开通、套餐、租户配置和隔离策略 |
| platform-permission | 用户、组织、角色、菜单、按钮权限和数据权限 |
| platform-mdm | 物料、供应商、客户、仓库、工厂、组织等主数据 |
| platform-file | 附件、对象存储、下载、预览和文件元数据 |
| platform-message | 站内信、邮件、短信、企业 IM 和业务通知 |
| platform-integration | 开放 API、Webhook、连接器、数据交换和外部系统适配 |
| platform-report | 指标、报表、看板、数据集和分析查询 |
| module-srm | 供应商准入、询报价、采购订单协同、交付协同、对账和绩效 |
| module-wms | 新平台内的仓储作业、库存、盘点、拣选和出入库 |
| module-mes | 生产工单、工序执行、报工、异常和设备采集预留 |

后续预留：

- module-qms：质量检验、来料检、过程检、成品检、不合格品处理。
- module-eam：设备台账、点检、保养、维修、备件。
- platform-ai：AI 助手、知识库、智能问答、经营分析辅助。

## 4. 技术路线

### 后端

- Spring Boot 3 + Java 17。
- Maven 多模块工程。
- 模块化单体优先，启动阶段由 `platform-bootstrap` 聚合所有模块。
- 模块内部按 `api/application/domain/infrastructure` 分层。
- 未来可按模块边界拆分微服务，例如独立拆分租户中心、集成中心、报表中心或 WMS 服务。

### 前端

- 本轮采用无第三方依赖的轻量前端骨架，先确保导航、路由和占位页面可启动。
- 后续建议升级为 Vue3 + Vite + Pinia + Element Plus。
- 菜单权限模型可对齐若依/RuoYi 的用户、角色、菜单、按钮权限体系。

### 数据与集成

- 初期可采用单库多租户字段隔离或独立 schema 策略。
- 商业化后按客户规模支持共享库、独立库、混合部署。
- 对外集成通过 `platform-integration` 统一承载，避免业务模块直接耦合外部系统。

## 5. 工程结构

```text
supply-chain-saas-platform/
  backend/
    pom.xml
    platform-bootstrap/
    platform-common/
    platform-auth/
    platform-tenant/
    platform-permission/
    platform-mdm/
    platform-file/
    platform-message/
    platform-integration/
    platform-report/
    module-srm/
    module-wms/
    module-mes/
  frontend/
    package.json
    index.html
    src/
      config/menu.js
      config/routes.js
      pages/placeholders.js
      main.js
      styles.css
  docs/
    供应链SaaS平台总体规划说明.md
```

后端每个模块预留统一包结构：

```text
api/              对外接口层
application/      应用服务与流程编排层
domain/           领域模型与业务规则层
infrastructure/   数据库、缓存、外部系统等基础设施适配层
```

## 6. 模块边界

### 平台能力模块

- `platform-common` 是最小共享内核，不允许反向依赖业务模块。
- `platform-auth` 只负责认证，不管理角色菜单。
- `platform-permission` 负责授权、菜单和数据权限，不负责 Token 发放。
- `platform-tenant` 负责租户生命周期和隔离策略，不沉淀具体业务单据。
- `platform-mdm` 负责共享主数据，不承载采购、仓储、生产流程。
- `platform-file`、`platform-message`、`platform-integration`、`platform-report` 是通用能力，业务模块通过接口调用，不直接复制能力实现。

### 业务域模块

- `module-srm` 聚焦供应商协同和采购协同。
- `module-wms` 聚焦新平台内仓储业务，与旧 WMS 并行存在，不直接混入旧项目代码。
- `module-mes` 聚焦生产执行，后续与 WMS、QMS、EAM 联动。

### 依赖原则

- 业务模块可以依赖平台能力模块。
- 平台能力模块不能依赖业务模块。
- 业务模块之间避免直接互相调用，优先通过应用服务接口、领域事件或集成中心衔接。
- 需要拆分微服务时，优先按租户、权限、主数据、集成、报表、SRM、WMS、MES 等边界拆分。

## 7. 商业化模式

- SaaS 订阅：按租户、用户数、模块包、数据容量和服务等级计费。
- 模块授权：SRM、WMS、MES、QMS、EAM、数据看板、AI 助手按模块开通。
- 行业版本：面向电子、汽车零部件、装备制造、医药、食品等行业配置差异化模板。
- 增值服务：实施配置、数据迁移、系统集成、报表开发、AI 知识库建设。
- 私有化部署：面向大型客户提供专属环境、独立数据库、专属集成通道和高级安全能力。

## 8. 分阶段建设计划

### 第一阶段：平台骨架与基础能力

- 完成主工程、后端多模块、前端菜单、登录页、首页和健康检查。
- 建立租户、权限、菜单、主数据、文件、消息、集成、报表等模块边界。
- 输出总体规划、启动说明和模块 README。

### 第二阶段：平台底座可用

- 接入数据库、缓存、统一异常、日志审计、基础权限和租户上下文。
- 完成用户、组织、角色、菜单、租户、套餐和数据权限基础功能。
- 前端升级为正式 Vue3/RuoYi 风格工程。

### 第三阶段：业务 MVP

- SRM：供应商档案、供应商准入、采购订单协同、交付反馈。
- WMS：仓库、库位、库存、入库、出库、盘点基础闭环。
- MES：工单、工序、报工和生产异常基础闭环。

### 第四阶段：商业化增强

- 套餐计费、租户运营、开放 API、Webhook、消息通知、报表看板。
- 支持 ERP、PLM、OA、TMS、旧 WMS/MES 等外部系统集成。
- 完善导入导出、审计追踪、数据权限、性能和可观测性。

### 第五阶段：智能化与生态化

- 建设 AI 助手、知识库问答、异常解释、供应链指标分析和操作建议。
- 引入 QMS、EAM、供应链计划、协同门户等扩展模块。
- 根据客户规模拆分微服务、独立数据域和行业插件生态。

