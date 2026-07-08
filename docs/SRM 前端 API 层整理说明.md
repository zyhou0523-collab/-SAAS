# SRM 前端 API 层整理说明

## 新增

- `frontend/src/api/srm/client.js`
- `frontend/src/adapters/srm/runtime.js`
- `frontend/src/adapters/srm/supplier-data.js`
- `frontend/src/adapters/srm/sourcing-data.js`
- `frontend/src/adapters/srm/purchase-order-data.js`
- `frontend/src/adapters/srm/delivery-notice-data.js`
- `frontend/src/adapters/srm/fulfillment-settlement-data.js`

## 规则

- 页面不再直接 import `mock/srm/*`，改为 import `adapters/srm/*`。
- adapters 在 Real Backend Mode 下异步加载 API 数据，并保留 Preview mock fallback。
- `frontend/src/utils/pagination.js` 支持识别后端 PageResult 元数据。

## 说明

`frontend/src/data` 被 `.gitignore` 忽略，因此适配层最终放在 `frontend/src/adapters/srm`。
