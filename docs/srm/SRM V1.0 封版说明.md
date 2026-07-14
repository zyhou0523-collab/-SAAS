# SRM V1.0 封版说明

## 1. 版本信息

| 项目 | 内容 |
| --- | --- |
| 版本名称 | SRM V1.0 Preview + Real Backend |
| release 分支 | `release/srm-v1.0-preview-real-backend` |
| release tag | `Vsrm-v1.0-preview-real-backend` |
| 封版代码基线 commit | `79b4d1107cd96f57bd740e29b8fe41044a15bfa0` |
| 封版文档提交 | 以本文件提交后的 Git commit 为准 |
| 远程仓库 | `https://github.com/zyhou0523-collab/-SAAS.git` |
| WEB | `http://127.0.0.1:5188` |
| Real Backend API | `http://127.0.0.1:8081` |
| Preview API | `http://127.0.0.1:18080` |
| MySQL | `supply_chain_saas_dev` |

## 2. 完成功能范围

- SaaS 平台底座、租户、菜单、权限和模块授权基线。
- MDM 主数据中心基础数据引用。
- SRM 工作台。
- SRM 供应商管理、供应商准入、资质、联系人、供应商用户绑定。
- SRM 询价、报价、价格对比。
- SRM 采购订单、供应商确认、订单变更记录。
- SRM 送货通知、交付计划和集成事件记录。
- SRM 履约结果、对账单、发票登记。
- SRM 供应商门户读链。
- Preview Mode mock-memory 演示链路。
- Real Backend Mode MySQL 读写链路。
- SRM 独立模块授权、菜单、权限与租户数据隔离基线。

## 3. 未完成或未验证范围

- Docker Mode 未完成最终运行态验证。
- 截图级浏览器自动化在本机内置浏览器中仍存在超时，已采用 HTTP、API、数据库验证作为替代验收，并建议人工补充页面截图确认。
- WMS、MES、OA 不属于本次 SRM V1.0 封版范围。
- 商用部署的性能压测、灰度发布、备份恢复演练不属于本次本地封版范围。

## 4. Preview Mode 状态

Preview Mode 可用：

- `GET /api/platform/health` 返回 `UP`。
- 数据源为 `mock-memory`。
- 价格对比列表接口正常。
- 发票登记 `create -> update -> void -> list` 已通过。
- 18080 Preview API 在写链验证后已重启，mock-memory 测试记录已恢复为初始化基线。

Preview Mode 适合产品演示、前端交互验证和非持久化写操作沙箱，不等同于 MySQL 持久化验收。

## 5. Real Backend Mode 状态

Real Backend Mode 可用：

- `GET /api/platform/health` 返回 `UP`。
- MySQL 可连接。
- 11 个 SRM Real Backend 读接口回归通过。
- 7 个 SRM 核心写接口已经通过真实 MySQL 写入验证。
- `TEST_5_9_1` 与 `TEST_5_9_FINAL` 测试数据均已清理，主表残留为 0。

## 6. 已真实联调的读接口

- `GET /api/srm/suppliers`
- `GET /api/srm/inquiries`
- `GET /api/srm/quotations`
- `GET /api/srm/price-compare`
- `GET /api/srm/purchase-orders`
- `GET /api/srm/delivery-notices`
- `GET /api/srm/fulfillment-results`
- `GET /api/srm/reconciliations`
- `GET /api/srm/invoices`
- `GET /api/srm/supplier-portal/dashboard`
- `GET /api/srm/module-license/current`

## 7. 已真实验证的写接口

- 询价单新增、编辑、发布。
- 报价单新增、提交。
- 采购订单新增、编辑、发布。
- 送货通知新增、提交。
- 履约结果新增。
- 对账单新增、关闭。
- 发票登记新增、编辑、作废。

最终复核使用 `TEST_5_9_FINAL` 前缀，29 个 API 步骤全部返回 `code=0`，验证后已清理测试数据。

## 8. 仍使用 mock 的范围

- Preview API 的 mock-memory 数据。
- Preview Mode 发票写链沙箱。
- 未接入真实外部系统的集成回调演示数据。

## 9. MySQL 初始化状态

当前 MySQL 已具备 SRM 演示数据和 Real Backend 验证数据基础。最终清理后主表状态：

| 表 | 总量 | `TEST_5_9_FINAL` 残留 |
| --- | ---: | ---: |
| `srm_inquiry` | 4 | 0 |
| `srm_quotation` | 4 | 0 |
| `srm_purchase_order` | 5 | 0 |
| `srm_delivery_notice` | 5 | 0 |
| `srm_fulfillment_result` | 6 | 0 |
| `srm_reconciliation` | 6 | 0 |
| `srm_invoice` | 5 | 0 |

ALPHA/BETA demo 数据未被污染。

## 10. SRM 独立模块结论

SRM 可以作为独立模块演示、授权和销售：

- SRM 菜单不依赖 WMS 菜单。
- SRM 采购订单不依赖 WMS 单据。
- SRM 送货通知不直接生成 WMS 入库单。
- SRM 履约结果不强制来自 WMS。
- SRM 对账不强制依赖 WMS 收货。
- SRM 与外部系统交互通过标准接口、事件或集成记录预留。
- 未开通 WMS 不影响 SRM 主流程。

## 11. 问题分级

| 级别 | 结论 |
| --- | --- |
| P0 | 无 |
| P1 | 无 |
| P2 | 浏览器截图自动化超时；Docker Mode 未最终验证；历史未提交配置/文档仍留在工作区但未进入封版提交 |
| P3 | 文档索引、错误提示、部署细节、性能和运维演练可在后续商用部署阶段优化 |

## 12. 是否可用于演示

可以用于 Preview Mode 演示和 Real Backend Mode 读写链演示。浏览器截图级自动化未稳定完成，演示前建议人工打开关键页面确认。

## 13. 是否可进入进一步商用部署验证

可以进入进一步商用部署验证。建议后续补充：

1. Docker Mode 最终运行态验证。
2. 服务器部署、备份恢复、日志轮转、监控告警。
3. 外部系统集成联调。
4. 性能压测和并发写入验证。
5. WMS 独立模块迁移设计。

## 14. 封版判断

SRM V1.0 最终封版门禁通过。建议创建 release 分支并打 tag：

- 分支：`release/srm-v1.0-preview-real-backend`
- tag：`Vsrm-v1.0-preview-real-backend`
