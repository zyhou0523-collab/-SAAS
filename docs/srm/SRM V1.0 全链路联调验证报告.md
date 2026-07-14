# SRM V1.0 全链路联调验证报告

验证日期：2026-07-14

## 验证范围

- Preview Mode：mock-memory API、SRM 主要链路接口、供应商门户接口。
- Real Backend Mode：Spring Boot + MySQL，前端通过 `srmApiMode=real` 访问真实接口。
- MySQL：SRM 主链路表、租户授权、供应商用户绑定、字符集。
- 多租户与供应商隔离：ALPHA / BETA 租户，采购员 / 供应商用户。
- 模块独立性：SRM 在 WMS/MES/OA 不同授权状态下独立运行。

## 当前运行地址

- 前端 WEB：`http://127.0.0.1:5188`
- Real Backend API：`http://127.0.0.1:8081/api/platform/health`
- Preview API 现有 8080 进程：`http://127.0.0.1:8080/api/platform/health`
- Preview API 修复回归端口：`http://127.0.0.1:18080/api/platform/health`

说明：本轮修复了 Preview API 的 `/api/srm/price-compare` 列表接口。由于旧 8080 进程无法在自动授权超时情况下停止，补丁在 `18080` 临时端口完成回归；重启 `npm run api` 后 8080 会加载同一修复。

## 结论

- Preview Mode：通过，价格对比列表缺口已修复并在 `18080` 回归通过。
- Real Backend Mode：通过，SRM 主链路接口均返回 `code=0`。
- MySQL：通过，库和业务表为 `utf8mb4_0900_ai_ci`，SRM 主链路数据存在。
- 租户隔离：通过，ALPHA / BETA 列表仅返回本租户数据，跨租户详情 `data=null`。
- 供应商隔离：通过，供应商门户仅返回绑定供应商数据。
- 模块解耦：通过，BETA 未授权 WMS 时 SRM 供应商门户和订单接口仍可用。

## 已验证链路

1. 供应商管理：列表、详情、供应商门户资料。
2. 询价：列表、详情。
3. 报价：列表、详情。
4. 价格对比：Real Backend 详情、Preview 列表与详情。
5. 采购订单：列表、详情、订单确认列表。
6. 送货通知：列表、详情、集成记录。
7. 履约结果：列表、详情、异常列表。
8. 对账单：列表、详情。
9. 发票登记：列表、详情。
10. 供应商门户：首页、待办、我的询价、我的报价、我的订单、我的送货通知、我的履约结果、我的对账单、我的发票、企业信息、资质信息。

## 已发现问题

- P0：无。
- P1：无阻断项。Preview 价格对比列表 404 已修复。
- P2：浏览器自动化插件连续超时，页面级验证改用 WEB 资源可达性 + API 矩阵；建议后续用稳定 Playwright 环境补截图验收。
- P2：`/api/srm/fulfillment-results/exceptions` 返回数组，不是统一分页对象；不影响当前页面主链路，但建议 5.9 统一响应契约。
- P3：未执行新增/提交/审批类写操作，避免污染本地 MySQL 基线数据。

## 封版判断

SRM V1.0 已具备进入 5.9 封版准备的条件。建议 5.9 继续做截图级 UI 回归、写操作沙箱数据回归、Docker/部署脚本验证和接口契约统一。
