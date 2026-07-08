# SRM 阶段5.6.13 封版说明

## 版本信息

- 当前版本名称: SRM Stage 5.6.13 Real Backend Tenant Regression
- 当前分支来源: `release/saas-platform-srm-stage5.6-ui`
- 建议封版分支: `release/saas-platform-srm-stage5.6.13-realbackend`
- 基线 HEAD: `bb1f3c4d7898ef9e57523aac20d044986c970df5`

## 完成范围

- SaaS 平台底座、MDM、SRM 5.6 页面继续保留。
- SRM 列表接口统一 PageResult。
- SRM 详情 VO 明细装配。
- SRM 前端统一 API client 与 adapters。
- Real Backend / Preview API 双模式切换。
- MySQL supplier profile 与 MDM supplier 演示数据引用修复。
- 租户账号 Real Backend 页面回归。
- 供应商账号 supplierScoped 数据过滤修复。

## 未完成范围

- 未进入 5.7 新业务开发。
- 未新增供应商门户新功能。
- 未迁移 WMS。
- 未验证 Docker Mode。

## 运行状态

- WEB: `http://127.0.0.1:5188`
- Preview API: `http://127.0.0.1:8080/api/platform/health`，UP，mock-memory
- Real Backend: `http://127.0.0.1:8081/api/platform/health`，UP，MySQL
- MySQL: `supply_chain_saas_dev`

## 已验证账号

- `alpha_admin / admin123`
- `alpha_buyer / admin123`
- `alpha_supplier / admin123`
- `beta_admin / admin123`
- `beta_buyer / admin123`
- `beta_supplier / admin123`

## 已知问题

- P2: 个别字段展示 `undefined`。
- P2: 少量页面仍有 Preview 静态文案。
- P3: Docker Mode 未验证。
- P3: 供应商隔离演示数据分布较集中。

## 进入 5.7 结论

建议进入 5.7。当前无 P0/P1 阻塞项。
