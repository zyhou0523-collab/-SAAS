# SRM 预览版开发可行性结论

制定日期：2026-07-07

## 结论

当前可以开始 SRM 预览版开发。

该结论仅适用于 Preview Mode 下的页面、菜单、流程、接口契约、mock API、mock 数据、真实后端骨架和 SQL 草案开发。不代表 SRM 正式后端已经可以上线，也不代表 MySQL tenant 强隔离已经运行态通过。

## 可以立即开展的内容

- SRM 菜单和路由规划。
- SRM 页面原型和基础交互。
- SRM mock 数据和 preview API。
- `/api/srm/**` 接口契约。
- `module-srm` controller/service/mapper/entity 骨架。
- `srm_*` MySQL 表结构草案。
- init data、demo data、migration、rollback。
- SRM 权限点、按钮、角色授权说明。
- SRM tenant_id 隔离说明。
- SRM 测试用例和切换真实后端说明。

## 暂不开展的内容

- 采购订单、送货单、报价、对账开票等正式业务闭环实现。
- 依赖真实 MySQL 事务和锁的业务规则。
- 依赖正式认证和数据权限拦截的生产级写接口。
- 与 ERP、SAP、OA、旧 WMS 的真实接口联调。
- 任何会破坏当前平台底座或 MDM 预览能力的重构。

## 当前可以同步生成的真实后端资产

可以同步生成：

- `backend/module-srm` 分层骨架。
- SRM Controller 请求路径和 DTO。
- SRM Service 接口与占位实现。
- SRM Mapper 接口与 XML/注解占位。
- SRM Entity/POJO。
- OpenAPI 注解预留。
- 操作日志注解或说明预留。

这些资产不要求当前环境立即运行，但必须能在 JDK、Maven 环境具备后进入编译和联调。

## 当前可以同步生成的 SQL 资产

可以同步生成：

- `backend/sql/srm/001_schema.sql`
- `backend/sql/srm/002_init_data.sql`
- `backend/sql/srm/003_demo_data.sql`
- `backend/sql/srm/migration`
- `backend/sql/srm/rollback`
- `docs/SRM 数据库设计说明.md`

所有 SRM 租户级表必须包含 `tenant_id`，并按 `(tenant_id, document_no, del_flag)` 或 `(tenant_id, code, del_flag)` 设计唯一约束。

## 后续必须等待正式环境验证的内容

- Spring Boot 编译和启动。
- SRM Controller 真实 HTTP 调用。
- MySQL schema、demo data、migration 执行。
- MyBatis mapper 与 SQL 查询。
- tenant_id SQL 自动过滤。
- 正式认证、角色权限、按钮权限、数据权限。
- Docker Compose 构建和服务器部署。

## 如何保证未来切换真实后端

- Preview API 和真实后端使用同一 `/api/srm/**` 契约。
- 前端只依赖 API client，不直接依赖 mock 数据结构。
- mock 数据字段与 MySQL 表字段保持可映射。
- SRM 表使用 `srm_*` 前缀并包含 `tenant_id`。
- SRM 只通过 MDM、文件、消息、编码规则等平台能力引用公共数据。
- 每个页面完成时同步更新接口文档和测试用例。

## 推荐下一步

下一步建议启动“SRM 预览版一期”，先完成：

1. SRM 模块边界和菜单结构。
2. SRM 接口契约清单。
3. SRM 页面原型。
4. SRM mock 数据和 preview API。
5. SRM 后端骨架和 SQL 草案。

完成上述内容后，再决定是否进入正式后端联调环境搭建。
