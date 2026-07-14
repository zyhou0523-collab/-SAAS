# SRM Preview Mode 验证报告

验证日期：2026-07-14

## 运行模式

- 数据源：mock-memory
- 默认端口：`http://127.0.0.1:8080`
- 本轮回归端口：`http://127.0.0.1:18080`

说明：8080 已有旧 Preview API 进程，停止进程的授权审核连续超时；因此本轮在 `18080` 启动新 Preview API 回归已修复代码。重启默认 `npm run api` 后，8080 会加载同一修复。

## 验证结果

| 接口 | 结果 | 说明 |
| --- | --- | --- |
| `/api/platform/health` | PASS | 返回 UP / mock-memory |
| `/api/srm/dashboard/summary` | PASS | 工作台 mock 数据可用 |
| `/api/srm/price-compare?pageNum=1&pageSize=5` | PASS | 本轮补齐，total=4 |
| `/api/srm/price-compare/IQ-T10001-002` | PASS | lines=2，suppliers=3 |
| `/api/srm/price-compare/IQ-T10001-004` | PASS | recommendations=2 |
| `/api/srm/purchase-orders?pageNum=1&pageSize=5` | PASS | mock 数据可用 |
| `/api/srm/supplier-portal/dashboard` | PASS | 供应商门户 mock 数据可用 |
| `/api/srm/module-license/current` | PASS | 模块授权 mock 数据可用 |

## 修复内容

Preview API 增加：

```text
GET /api/srm/price-compare
```

该接口复用现有询价 mock 数据，过滤草稿和取消状态，并返回统一分页对象。

## 结论

Preview Mode 通过 5.8 基线验收。默认 8080 端口需要重启进程后生效。
