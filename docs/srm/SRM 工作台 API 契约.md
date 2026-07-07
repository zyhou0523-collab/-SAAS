# SRM 工作台 API 契约

更新日期：2026-07-07

## Base Path

```text
/api/srm/dashboard
```

## 统一响应

```json
{
  "code": 0,
  "message": "ok",
  "data": {},
  "timestamp": "2026-07-07T00:00:00.000Z"
}
```

## 接口清单

| 接口 | 方法 | 说明 | Preview API | Real Controller |
| --- | --- | --- | --- | --- |
| `/summary` | GET | 工作台汇总指标 | 已实现 | `SrmDashboardController.summary` |
| `/order-status` | GET | 采购订单状态分布 | 已实现 | `SrmDashboardController.orderStatus` |
| `/delivery-status` | GET | 送货单状态分布 | 已实现 | `SrmDashboardController.deliveryStatus` |
| `/recent-orders` | GET | 最近采购订单 | 已实现 | `SrmDashboardController.recentOrders` |
| `/recent-deliveries` | GET | 最近送货单 | 已实现 | `SrmDashboardController.recentDeliveries` |
| `/alerts` | GET | 异常提醒 | 已实现 | `SrmDashboardController.alerts` |

## 请求头

Preview Mode 支持：

```text
X-Tenant-Id
X-Tenant-Code
X-User-Id
X-Username
X-Platform-Super-Admin
Authorization
```

Real Backend Mode 必须从 token claims 解析租户和用户上下文，不能信任前端传入的 `tenant_id`。

## supplier_id 隔离

供应商用户必须通过 `srm_supplier_user` 绑定关系获取 supplier_id 范围。

Preview Mode 通过 mock 绑定：

```text
alpha_supplier -> T10001 / 111001
beta_supplier -> T10002 / 121001
```

Real Backend Mode 不允许前端通过 URL 参数任意切换 supplier_id。

## 响应结构

### `/summary`

```json
{
  "tenantId": "T10001",
  "pendingOrderConfirmCount": 8,
  "pendingInquiryQuoteCount": 5,
  "pendingDeliveryOrderCount": 12,
  "pendingWmsSyncCount": 3,
  "pendingReconciliationCount": 4,
  "abnormalReceiptCount": 2,
  "supplierCount": 38,
  "monthlyPoAmount": 1285600.75
}
```

### `/order-status` 与 `/delivery-status`

```json
[
  {
    "statusCode": "SUPPLIER_CONFIRMING",
    "statusName": "待供应商确认",
    "count": 8
  }
]
```

### `/recent-orders`

```json
[
  {
    "orderNo": "PO-A202607070001",
    "supplierName": "CATL 电芯供应商",
    "amount": 186000.5,
    "status": "SUPPLIER_CONFIRMING",
    "confirmStatus": "PENDING",
    "deliveryDate": "2026-07-12"
  }
]
```

### `/recent-deliveries`

```json
[
  {
    "deliveryNo": "ASN-A202607070001",
    "orderNo": "PO-A202607060021",
    "supplierName": "CATL 电芯供应商",
    "expectedArrivalTime": "2026-07-09 09:30",
    "status": "SYNCING_WMS",
    "wmsSyncStatus": "FAILED"
  }
]
```

### `/alerts`

```json
[
  {
    "alertType": "WMS_SYNC_FAILED",
    "severity": "HIGH",
    "title": "送货单 ASN-A202607070001 同步 WMS 失败",
    "owner": "alpha_warehouse",
    "createdAt": "2026-07-07 15:10"
  }
]
```
