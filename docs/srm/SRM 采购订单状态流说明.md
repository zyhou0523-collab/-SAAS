# SRM 采购订单状态流说明

## 采购订单状态

- `DRAFT`：草稿
- `PUBLISHED`：已发布
- `PENDING_CONFIRM`：待供应商确认
- `CONFIRMED`：已确认
- `PARTIAL_CONFIRMED`：部分确认
- `REJECTED`：已拒绝
- `PENDING_DELIVERY`：待交付
- `PARTIAL_DELIVERED`：部分交付
- `DELIVERED`：已交付
- `PENDING_RECONCILIATION`：待对账
- `CLOSED`：已关闭
- `CANCELLED`：已取消

## 供应商确认状态

- `PENDING`：待确认
- `ACCEPTED`：已接受
- `PARTIAL_ACCEPTED`：部分接受
- `REJECTED`：已拒绝

## 对外交互状态

- `NOT_SYNCED`：未同步
- `PENDING_SYNC`：待同步
- `SYNCED`：已同步
- `SYNC_FAILED`：同步失败
- `NO_NEED`：无需同步

对外交互状态是通用集成状态，不等于 WMS 状态。

## 典型流转

```mermaid
flowchart LR
  A["草稿"] --> B["待供应商确认"]
  B --> C["已确认"]
  B --> D["部分确认"]
  B --> E["已拒绝"]
  C --> F["待交付"]
  D --> F
  F --> G["部分交付"]
  G --> H["已交付"]
  H --> I["待对账"]
  A --> J["已取消"]
  B --> J
  I --> K["已关闭"]
```
