# SRM 标准履约结果回写接口契约

## 接口

`POST /api/srm/fulfillment-results/external-callback`

该接口是通用履约结果回写接口，不是 WMS 专用接口。

## 请求字段

| 字段 | 说明 |
| --- | --- |
| `tenant_id` | 租户 ID |
| `source_system` | 来源系统，如 ERP、WMS、MES、THIRD_PARTY |
| `source_business_no` | 来源系统业务单号 |
| `delivery_notice_no` | SRM 送货通知号 |
| `purchase_order_no` | SRM 采购订单号 |
| `line_no` | 行号 |
| `material_code` | MDM 物料编码 |
| `fulfilled_qty` | 实际交付数量 |
| `confirmed_qty` | 确认履约数量 |
| `exception_qty` | 异常数量 |
| `fulfillment_status` | 履约状态 |
| `exception_reason` | 异常原因 |
| `fulfillment_time` | 履约时间 |
| `operator` | 操作人或外部系统用户 |

## 响应结构

```json
{
  "code": 0,
  "message": "ok",
  "data": {
    "fulfillmentResultId": "FR-T10001-...",
    "fulfillmentResultNo": "FR-A-202607-001",
    "fulfillmentSource": "ERP",
    "fulfillmentStatus": "CONFIRMED"
  }
}
```

## 校验要求

- `tenant_id` 必须能识别到有效租户。
- `delivery_notice_no` 与 `purchase_order_no` 必须属于同一租户。
- 来源系统必须在租户授权或集成中心配置中可识别。
- 供应商用户上下文不得使用外部回写接口伪造其他供应商数据。
