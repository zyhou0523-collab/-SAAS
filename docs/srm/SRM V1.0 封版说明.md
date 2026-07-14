# SRM V1.0 封版说明

## 1. 版本信息

| 项目 | 内容 |
| --- | --- |
| 版本名称 | SRM V1.0 Preview + Real Backend Baseline |
| 当前工作分支 | `codex/srm-stage5.7-supplier-portal` |
| 验证基线 commit | `b633d4860858fe6b628374976ea01406429886ca` |
| 远程仓库 | `https://github.com/zyhou0523-collab/-SAAS.git` |
| WEB | `http://127.0.0.1:5188` |
| Preview API | `http://127.0.0.1:18080` |
| Real Backend API | `http://127.0.0.1:8081` |
| MySQL | `supply_chain_saas_dev` |

说明：本文件记录 5.9 验证结论。若后续提交本文件，最终 commit hash 以 Git 提交结果为准。

## 2. 完成功能范围

已完成并可用于演示的范围：

- SaaS 平台底座。
- MDM 主数据中心。
- SRM 工作台。
- SRM 供应商管理。
- SRM 询价、报价、价格对比。
- SRM 采购订单与供应商确认。
- SRM 送货通知。
- SRM 履约反馈。
- SRM 对账单。
- SRM 发票登记。
- SRM 供应商门户读链。
- SRM 模块授权、菜单和数据隔离基线。
- Preview Mode 写操作沙箱链路。
- Real Backend Mode 健康检查、MySQL 连接和主要读接口。

## 3. 未完成或未通过范围

当前未通过正式封版的范围：

- Real Backend Mode 主业务写链。
- 供应商门户独立命名空间下的写接口。
- Docker Mode 最终运行态验证。
- 截图自动化稳定产物。

## 4. Preview Mode 状态

Preview Mode 可用：

- 健康接口返回 `UP`。
- 数据源为 `mock-memory`。
- 发票写链 500 已在 5.8.2 修复。
- 发票 `create -> detail -> update -> void` 已通过 Preview 验证。
- 价格对比列表接口可返回数据。

Preview Mode 适合：

- 产品演示。
- 前端交互验证。
- 非持久化写操作沙箱。

Preview Mode 不等同于：

- MySQL 持久化写入验证。
- 商用部署验收。

## 5. Real Backend Mode 状态

Real Backend Mode 当前状态：

- 健康接口返回 `UP`。
- MySQL 可连接。
- 读链可以用于页面和接口演示。
- 主业务写接口 Controller/Service 已暴露。
- 主业务写接口实写返回 500，未通过。

关键结论：

Real Backend Mode 不能在当前状态下声明 “SRM V1.0 写链封版完成”。

## 6. 已真实联调接口

已确认可用：

- `GET /api/platform/health`
- `GET /api/srm/*` 主要读接口。
- Preview API 写操作链路。

未通过：

- `POST /api/srm/inquiries`
- `POST /api/srm/quotations`
- `POST /api/srm/purchase-orders`
- `POST /api/srm/delivery-notices`
- `POST /api/srm/fulfillment-results`
- `POST /api/srm/reconciliations`
- `POST /api/srm/invoices`

## 7. 写接口验证结论

5.9 Real Backend 最小写接口探针全部返回 500。

数据库检查结果：

- 写入前 `TEST_5_9` 残留为 0。
- 写入后 `TEST_5_9` 残留仍为 0。
- ALPHA/BETA 演示数据未被污染。

详见：

- `docs/srm/SRM V1.0 Real Backend 写接口实写验证报告.md`

## 8. MySQL 初始化状态

MySQL 当前具备 SRM 演示数据：

- 询价：4。
- 采购订单：5。
- 送货通知：5。
- 履约结果：6。
- 对账单：6。
- 发票：5。

本轮未执行数据库重建，未覆盖演示数据。

## 9. SRM 独立模块结论

SRM 当前具备独立模块演示基础：

- SRM 菜单不依赖 WMS 菜单。
- SRM 采购订单不依赖 WMS 单据。
- SRM 送货通知不直接生成 WMS 入库单。
- SRM 履约结果可来自通用外部来源。
- SRM 对账不强制依赖 WMS 收货。
- SRM 与外部系统交互通过标准接口、事件或集成记录预留。

SRM 可作为独立模块授权、演示和销售基线，但 Real Backend 写链需先修复。

## 10. 问题分级

| 级别 | 结论 |
| --- | --- |
| P0 | 无 |
| P1 | Real Backend 主业务写接口实写 500 |
| P2 | 历史未提交文件、供应商门户写接口边界、截图自动化稳定性 |
| P3 | Docker Mode、错误信息、文档索引维护 |

## 11. 是否可用于演示

可以用于 Preview Mode 演示。

可以用于 Real Backend 读链演示。

不建议用于 Real Backend 写链演示。

## 12. 是否可进入商用部署验证

可以进入商用部署准备和缺口修复阶段。

不建议在当前状态下创建最终发布 tag 或声明 Real Backend 写链封版完成。

## 13. 后续建议

1. 修复 SRM 主要业务域 MyBatis 写 statement。
2. 重跑 5.9 `TEST_5_9` 写接口探针。
3. 通过后再创建最终 release tag。
4. 单独处理历史未提交配置和文档。
5. 补 Docker Mode 最终运行态验证。
