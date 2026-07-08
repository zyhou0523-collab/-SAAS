# SRM 前端 API 切换说明

## 当前前端状态

前端已存在 SRM API 层：

`frontend/src/api/srm/`

已识别模块：

- `dashboard.js`
- `suppliers.js`
- `sourcing.js`
- `purchase-orders.js`
- `delivery-notices.js`
- `fulfillment-settlement.js`

这些文件默认读取：

```javascript
window.__SRM_API_BASE_URL__ || 'http://127.0.0.1:8080/api/srm'
```

因此可以通过运行时变量把 SRM API 从 Preview API 切换到 Real Backend。

## Preview Mode

默认模式：

```javascript
window.__PLATFORM_API_BASE_URL__ = 'http://127.0.0.1:8080/api/platform';
window.__SRM_API_BASE_URL__ = 'http://127.0.0.1:8080/api/srm';
```

用途：

- 页面演示
- mock-memory 数据验证
- 不依赖 Java/MySQL 的快速预览

## Real Backend Mode

本机 Real Backend 建议配置：

```javascript
window.__PLATFORM_API_BASE_URL__ = 'http://127.0.0.1:8081/api/platform';
window.__SRM_API_BASE_URL__ = 'http://127.0.0.1:8081/api/srm';
```

用途：

- Spring Boot Controller 验证
- MyBatis mapper 验证
- MySQL demo 数据验证
- 租户/供应商数据范围专项验证

## 当前页面接入边界

当前 SRM 页面主体仍大量直接读取 `frontend/src/mock/srm/*` 的 Preview mock-memory 数据。也就是说：

- API 层已经具备切换入口。
- Real Backend API 已经能独立通过 HTTP 验证。
- 页面逐页从 mock 数据切到 `frontend/src/api/srm/*` 尚未完全完成。

## 后续接入建议

5.7 第一优先级建议不是新增业务模块，而是逐页接入真实 API：

1. 工作台：`dashboard.js`
2. 供应商管理：`suppliers.js`
3. 询价/报价/价格对比：`sourcing.js`
4. 采购订单/订单确认：`purchase-orders.js`
5. 送货通知/交付计划/对外交互记录：`delivery-notices.js`
6. 履约结果/对账单/发票登记：`fulfillment-settlement.js`

接入时必须保留 Preview fallback，不得删除 mock 数据。

