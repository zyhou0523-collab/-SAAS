# SRM 状态流设计

制定日期：2026-07-07

## 设计原则

- 状态值应进入平台字典或 SRM 字典配置。
- 状态变更必须记录操作日志。
- 供应商门户发起的状态变更必须校验 `supplier_id`。
- 重要状态变更触发消息中心通知。
- 对接 WMS、ERP、SAP 的状态变更必须写接口日志。

## 供应商状态

状态：

- `DRAFT`：草稿。
- `PENDING_ADMISSION`：准入中。
- `QUALIFIED`：合格。
- `ACTIVE`：合作中。
- `SUSPENDED`：暂停合作。
- `BLACKLISTED`：黑名单。
- `TERMINATED`：终止合作。

流转：

```text
DRAFT -> PENDING_ADMISSION -> QUALIFIED -> ACTIVE
ACTIVE -> SUSPENDED -> ACTIVE
ACTIVE -> TERMINATED
ACTIVE -> BLACKLISTED
SUSPENDED -> TERMINATED
```

## 供应商准入状态

状态：

- `DRAFT`：草稿。
- `SUBMITTED`：已提交。
- `REVIEWING`：审核中。
- `APPROVED`：已通过。
- `REJECTED`：已驳回。
- `CANCELLED`：已作废。

流转：

```text
DRAFT -> SUBMITTED -> REVIEWING -> APPROVED
DRAFT -> SUBMITTED -> REVIEWING -> REJECTED
DRAFT -> CANCELLED
REJECTED -> DRAFT
```

通过后更新供应商扩展档案的准入状态，并可触发供应商门户开通。

## 询价单状态

状态：

- `DRAFT`：草稿。
- `PUBLISHED`：已发布。
- `QUOTING`：报价中。
- `QUOTE_CLOSED`：报价截止。
- `COMPARED`：已比价。
- `AWARDED`：已定点。
- `CLOSED`：已关闭。
- `CANCELLED`：已取消。

流转：

```text
DRAFT -> PUBLISHED -> QUOTING -> QUOTE_CLOSED -> COMPARED -> AWARDED
PUBLISHED -> CANCELLED
QUOTING -> CLOSED
QUOTE_CLOSED -> CLOSED
```

## 报价单状态

状态：

- `DRAFT`：草稿。
- `SUBMITTED`：已提交。
- `WITHDRAWN`：已撤回。
- `REVIEWING`：采购审核中。
- `ACCEPTED`：已接受。
- `REJECTED`：已拒绝。
- `EXPIRED`：已过期。

流转：

```text
DRAFT -> SUBMITTED -> REVIEWING -> ACCEPTED
DRAFT -> SUBMITTED -> REVIEWING -> REJECTED
SUBMITTED -> WITHDRAWN
SUBMITTED -> EXPIRED
```

供应商只能修改 `DRAFT` 或允许撤回后的报价。

## 采购订单状态

状态：

- `DRAFT`：草稿。
- `RELEASED`：已发布。
- `SUPPLIER_CONFIRMING`：供应商确认中。
- `CONFIRMED`：已确认。
- `PART_CONFIRMED`：部分确认。
- `DELIVERING`：送货中。
- `RECEIVING`：收货中。
- `COMPLETED`：已完成。
- `CLOSED`：已关闭。
- `CANCELLED`：已取消。

流转：

```text
DRAFT -> RELEASED -> SUPPLIER_CONFIRMING -> CONFIRMED -> DELIVERING -> RECEIVING -> COMPLETED
SUPPLIER_CONFIRMING -> PART_CONFIRMED -> DELIVERING
RELEASED -> CANCELLED
CONFIRMED -> CLOSED
DELIVERING -> CLOSED
```

## 供应商确认状态

状态：

- `PENDING`：待确认。
- `CONFIRMED`：已确认。
- `PART_CONFIRMED`：部分确认。
- `REJECTED`：已拒绝。
- `CHANGED`：已变更。

流转：

```text
PENDING -> CONFIRMED
PENDING -> PART_CONFIRMED
PENDING -> REJECTED
CONFIRMED -> CHANGED
PART_CONFIRMED -> CHANGED
```

供应商确认差异必须保留确认数量、交期、拒绝原因。

## 送货单状态

状态：

- `DRAFT`：草稿。
- `SUBMITTED`：已提交。
- `APPROVED`：已审核。
- `SYNCING_WMS`：WMS 同步中。
- `SYNCED_WMS`：已同步 WMS。
- `ARRIVED`：已到货。
- `RECEIVED`：已收货。
- `CANCELLED`：已取消。
- `CLOSED`：已关闭。

流转：

```text
DRAFT -> SUBMITTED -> APPROVED -> SYNCING_WMS -> SYNCED_WMS -> ARRIVED -> RECEIVED -> CLOSED
DRAFT -> CANCELLED
SUBMITTED -> CANCELLED
SYNCING_WMS -> SUBMITTED
```

WMS 同步失败时送货单保持已提交或已审核状态，并记录同步日志。

## WMS 同步状态

状态：

- `NOT_SYNCED`：未同步。
- `SYNCING`：同步中。
- `SUCCESS`：同步成功。
- `FAILED`：同步失败。
- `RETRYING`：重试中。
- `CANCELLED`：取消同步。

流转：

```text
NOT_SYNCED -> SYNCING -> SUCCESS
NOT_SYNCED -> SYNCING -> FAILED -> RETRYING -> SUCCESS
FAILED -> CANCELLED
```

每次同步必须记录请求报文、响应报文、耗时、错误信息和 trace_id。

## 收货状态

状态：

- `PENDING`：待收货。
- `PART_RECEIVED`：部分收货。
- `RECEIVED`：已收货。
- `EXCEPTION`：收货异常。
- `REJECTED`：已拒收。
- `CLOSED`：已关闭。

流转：

```text
PENDING -> PART_RECEIVED -> RECEIVED -> CLOSED
PENDING -> RECEIVED -> CLOSED
PENDING -> EXCEPTION
PART_RECEIVED -> EXCEPTION
EXCEPTION -> CLOSED
```

收货结果通常由 WMS 回传，采购、仓管和供应商可查看差异。

## 对账单状态

状态：

- `DRAFT`：草稿。
- `SUBMITTED`：已提交。
- `SUPPLIER_CONFIRMING`：供应商确认中。
- `SUPPLIER_CONFIRMED`：供应商已确认。
- `FINANCE_REVIEWING`：财务审核中。
- `CONFIRMED`：已确认。
- `REJECTED`：已驳回。
- `CLOSED`：已关闭。

流转：

```text
DRAFT -> SUBMITTED -> SUPPLIER_CONFIRMING -> SUPPLIER_CONFIRMED -> FINANCE_REVIEWING -> CONFIRMED -> CLOSED
SUPPLIER_CONFIRMING -> REJECTED -> DRAFT
FINANCE_REVIEWING -> REJECTED -> DRAFT
```

## 发票状态

状态：

- `DRAFT`：草稿。
- `REGISTERED`：已登记。
- `FINANCE_REVIEWING`：财务审核中。
- `APPROVED`：已通过。
- `REJECTED`：已驳回。
- `VOIDED`：已作废。

流转：

```text
DRAFT -> REGISTERED -> FINANCE_REVIEWING -> APPROVED
FINANCE_REVIEWING -> REJECTED -> REGISTERED
REGISTERED -> VOIDED
```

发票附件必须引用文件中心，财务审核动作必须写操作日志。
