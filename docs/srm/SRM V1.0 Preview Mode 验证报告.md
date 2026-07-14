# SRM V1.0 Preview Mode 验证报告

## 1. 状态

Preview Mode 当前可用。

| 项目 | 结果 |
| --- | --- |
| API 地址 | `http://127.0.0.1:18080` |
| 健康接口 | `/api/platform/health` 返回 `UP` |
| 数据源 | `mock-memory` |
| 发票写链 | 5.8.2 已修复 |

## 2. 已验证范围

- 健康检查。
- 发票列表读取。
- 发票 `create -> detail -> update -> void`。
- 价格对比列表读取。
- SRM 页面可通过 WEB 访问。

## 3. 结论

Preview Mode 可用于产品演示和前端流程验证。

Preview Mode 不代表 Real Backend + MySQL 写链已通过。
