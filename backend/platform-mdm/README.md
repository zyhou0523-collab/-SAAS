# platform-mdm

主数据中心模块。

## 模块定位

- 负责物料、供应商、客户、仓库、工厂、组织等共享主数据。
- 为 SRM、WMS、MES、QMS、EAM 等业务模块提供统一主数据来源。

## 边界约束

- 不处理采购协同、库存作业、生产执行等业务流程。
- 主数据字段要保持可配置和可扩展，避免被单一模块业务绑死。

## 后续扩展

- `api`：主数据维护与查询接口。
- `application`：导入、校验、启停用、变更发布。
- `domain`：物料、供应商、客户、仓库、工厂模型。
- `infrastructure`：编码规则、导入导出、外部主数据同步适配。

## 本轮 MDM 设计产物

- `backend/sql/platform-mdm-schema.sql`：MDM 表结构建议。
- `backend/sql/platform-mdm-demo-data.sql`：按租户隔离的主数据演示样例。
- `docs/主数据中心MDM设计说明.md`
- `docs/WMS主数据现状分析表.md`
- `docs/WMS主数据到MDM字段映射表.md`
- `docs/主数据表结构设计.md`
- `docs/主数据与SRM-WMS-MES引用关系说明.md`
- `docs/WMS迁移到MDM的数据迁移策略.md`
- `docs/主数据导入导出设计.md`
- `docs/主数据测试用例.md`
