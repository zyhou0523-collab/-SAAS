# SRM MyBatis 写 statement 补齐说明

## 补齐的 Mapper XML

- `SrmInquiryMapper.xml`
- `SrmInquiryLineMapper.xml`
- `SrmInquirySupplierMapper.xml`
- `SrmQuotationMapper.xml`
- `SrmQuotationLineMapper.xml`
- `SrmPurchaseOrderMapper.xml`
- `SrmPurchaseOrderLineMapper.xml`
- `SrmOrderConfirmMapper.xml`
- `SrmOrderChangeRecordMapper.xml`
- `SrmDeliveryNoticeMapper.xml`
- `SrmDeliveryNoticeLineMapper.xml`
- `SrmDeliveryIntegrationLogMapper.xml`
- `SrmFulfillmentResultMapper.xml`
- `SrmFulfillmentResultLineMapper.xml`
- `SrmReconciliationMapper.xml`
- `SrmReconciliationLineMapper.xml`
- `SrmInvoiceMapper.xml`

## 主要 statement

- 询价：`insertInquiry`、`updateInquiry`、`updateStatus`、`clearLines`、`replaceLines`、`clearSuppliers`、`replaceSuppliers`、`markPublished`
- 报价：`insertQuotation`、`updateQuotation`、`updateStatus`、`clearLines`、`replaceLines`
- 采购订单：`insertPurchaseOrder`、`updatePurchaseOrder`、`updateStatus`、`clearLines`、`replaceLines`、`upsertConfirm`、`insertRecord`
- 送货通知：`insertDeliveryNotice`、`updateDeliveryNotice`、`updateStatus`、`clearLines`、`replaceLines`、`applyPlannedDeliveryQty`、`insertEventLog`、`insertRetrySuccessLog`
- 履约结果：`insertFulfillmentResult`、`insertExternalCallback`、`clearLines`、`replaceLines`、`applyFulfillmentProgress`
- 对账单：`insertReconciliation`、`updateStatus`、`generateLinesFromFulfillmentResults`
- 发票登记：`insertInvoice`、`updateInvoice`、`updateStatus`

## Service 事务补充

以下写入服务方法已补充 `@Transactional`，保证表头、明细、供应商范围、状态变更在异常时回滚：

- `SrmInquiryServiceImpl`
- `SrmQuotationServiceImpl`
- `SrmPurchaseOrderServiceImpl`
- `SrmDeliveryNoticeServiceImpl`
- `SrmFulfillmentResultServiceImpl`
- `SrmReconciliationServiceImpl`
- `SrmInvoiceServiceImpl`

## 字段映射原则

- 所有写 statement 按当前 MySQL 表结构落字段。
- 所有业务表写入 `tenant_id`。
- 新增和更新均维护 `create_by`、`create_time`、`update_by`、`update_time`。
- 状态字段不绕过业务 Service，由现有 Controller 和 Service 触发。
- 未新增跨模块依赖。
