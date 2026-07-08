# SRM 采购订单 API 契约

统一前缀：`/api/srm`

## 采购订单

| 方法 | 路径 | 说明 | tenant_id | supplier_id |
| --- | --- | --- | --- | --- |
| GET | `/purchase-orders` | 查询采购订单列表 | 必须 | 供应商用户必须 |
| GET | `/purchase-orders/{id}` | 查询采购订单详情 | 必须 | 供应商用户必须 |
| POST | `/purchase-orders` | 创建采购订单 | 必须 | 采购员选择 |
| PUT | `/purchase-orders/{id}` | 编辑采购订单 | 必须 | 采购员选择 |
| POST | `/purchase-orders/{id}/publish` | 发布采购订单 | 必须 | 订单供应商 |
| POST | `/purchase-orders/{id}/cancel` | 取消采购订单 | 必须 | 订单供应商 |
| POST | `/purchase-orders/{id}/close` | 关闭采购订单 | 必须 | 订单供应商 |
| GET | `/purchase-orders/{id}/source` | 来源追溯 | 必须 | 供应商用户必须 |
| GET | `/purchase-orders/{id}/integration-records` | 对外交互记录 | 必须 | 供应商用户必须 |

## 供应商确认

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/order-confirms` | 查询确认记录 |
| GET | `/order-confirms/{id}` | 查询确认详情 |
| POST | `/purchase-orders/{id}/confirm` | 接受或部分接受订单 |
| POST | `/purchase-orders/{id}/reject` | 拒绝订单 |
| GET | `/purchase-orders/{id}/confirm-records` | 查询订单确认记录 |

## 对外事件

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | `/purchase-orders/{id}/emit-event` | 发出通用采购订单事件 |
| GET | `/purchase-orders/{id}/events` | 查询订单事件 |
| GET | `/purchase-order-events/{id}` | 查询订单事件兼容路径 |

## 响应结构

```json
{
  "code": 0,
  "message": "ok",
  "data": {},
  "timestamp": "2026-07-08T00:00:00.000Z",
  "source": "preview-api"
}
```

## Contract First 要求

Preview API 与真实 Spring Boot 后端必须保持同一路径、同一字段含义和同一状态枚举。
