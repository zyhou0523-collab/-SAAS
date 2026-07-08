# SRM Mapper 与 SQL 对齐说明

## 本轮对齐结果

本轮新增 `backend/module-srm/src/main/resources/mapper/srm/`，让 `application.yml` 中的：

```yaml
mybatis:
  mapper-locations: classpath*:mapper/**/*Mapper.xml
```

可以实际加载 SRM mapper XML。

## 新增 mapper XML

- `SrmInquiryMapper.xml`
- `SrmInquiryLineMapper.xml`
- `SrmInquirySupplierMapper.xml`
- `SrmQuotationMapper.xml`
- `SrmQuotationLineMapper.xml`
- `SrmPriceCompareMapper.xml`
- `SrmPurchaseOrderMapper.xml`
- `SrmPurchaseOrderLineMapper.xml`
- `SrmOrderConfirmMapper.xml`
- `SrmOrderChangeRecordMapper.xml`
- `SrmPurchaseOrderEventMapper.xml`
- `SrmDeliveryNoticeMapper.xml`
- `SrmDeliveryNoticeLineMapper.xml`
- `SrmDeliveryIntegrationLogMapper.xml`
- `SrmFulfillmentResultMapper.xml`
- `SrmFulfillmentResultLineMapper.xml`
- `SrmReconciliationMapper.xml`
- `SrmReconciliationLineMapper.xml`
- `SrmInvoiceMapper.xml`

## schema 对齐

真实库 `mdm_supplier` 缺少 mapper 和基线 schema 已使用的审计/逻辑删除字段。已新增 migration：

`sql/mysql/srm/migration/V202607081700__align_mdm_supplier_audit_columns.sql`

新增字段：

- `create_by`
- `update_by`
- `del_flag`

## VO 映射对齐

部分 VO 是 Java record，并包含 `List<?>` 明细字段。MyBatis 对 record 会走构造器映射，列表页只查询头信息时会因为构造参数不完整导致 500。

本轮在以下 VO 中增加轻量构造器，并把明细集合默认为 `List.of()`：

- `InquiryVO`
- `QuotationVO`
- `PriceCompareVO`
- `PurchaseOrderVO`
- `DeliveryNoticeVO`
- `FulfillmentResultVO`
- `ReconciliationVO`

## 已修复的具体 mapper 问题

- `SrmQuotationMapper.xml` 移除不存在的 `query.keyword` 条件。
- `SrmPriceCompareController` 增加无路径参数查询入口，避免 `/api/srm/price-compare` 访问异常。
- `SrmSupplierMapper` 依赖的 `mdm_supplier.del_flag` 已通过 migration 对齐真实库。

## 当前边界

- 当前列表和详情接口优先返回头信息。
- 明细行 mapper 已存在，但详情 VO 的 `lines`、`suppliers`、`confirmRecords`、`events` 等集合尚未全部通过 nested select 装配。
- 字典翻译当前仍以状态 code 兼容返回，未接入统一字典名称翻译。
- `srm_supplier_profile` 与 `mdm_supplier` 的演示数据存在引用不完整现象，部分供应商 code/name 为空，需要后续补 seed 数据或修正引用关系。

