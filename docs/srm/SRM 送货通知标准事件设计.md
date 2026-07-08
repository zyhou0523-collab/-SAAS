# SRM 送货通知标准事件设计

## 事件名称

`DeliveryNoticeSubmitted`

## 事件内容

```json
{
  "tenant_id": "T10001",
  "delivery_notice_no": "ASN-A-202607-001",
  "purchase_order_no": "PO-A-202607-003",
  "supplier_code": "SUP-CATL-001",
  "supplier_name": "CATL 电芯供应商",
  "factory_code": "PLANT-HZ",
  "receiving_location_code": "WH-HZ-CENTRAL",
  "expected_arrival_date": "2026-08-15",
  "lines": [
    {
      "material_code": "GT3-10KD1R11004",
      "material_name": "三相并网逆变器",
      "specification": "标准量产规格",
      "delivery_qty": 24,
      "unit_code": "PCS",
      "batch_no": "BATCH-A-001-1",
      "manage_sn_flag": true
    }
  ]
}
```

## 路由原则

事件为通用 SRM 事件，目标系统可以是集成中心、ERP、MES 或第三方系统，由客户授权和集成规则决定。
