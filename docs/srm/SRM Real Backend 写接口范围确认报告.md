# SRM Real Backend 写接口范围确认报告

## 1. 确认方式

本报告基于 Real Backend Controller 静态扫描确认写接口范围。

扫描目录：

- `backend/module-srm/src/main/java/com/supplychain/saas/module/srm/controller`

本轮未对 Real Backend 执行 SRM 写接口调用，避免污染正式 MySQL 演示数据。

## 2. 分类说明

| 分类 | 含义 |
| --- | --- |
| A | 已实现且本轮已安全实写验证 |
| B | 已实现，但本轮未执行实写验证 |
| C | 仅有读接口、骨架、未暴露或当前不支持 |
| D | Preview Mode 支持，Real Backend 未按同等方式确认 |

## 3. A 类：已实现且本轮已安全实写验证

本轮没有将任何 Real Backend SRM 写接口归入 A 类。

原因：

- 当前 Real Backend 连接 MySQL，写操作会影响演示租户数据。
- 本轮目标是封版前 P2 收口，不执行无回滚保护的真实业务写入。
- 需要在 5.9 使用独立测试租户、事务回滚或临时测试库补充实写验证。

## 4. B 类：已实现但本轮未实写

以下接口在 Real Backend Controller 中已暴露写入口，但本轮仅确认代码层存在，未执行真实写入。

### 4.1 供应商管理

Controller：

- `SrmSupplierController`

写接口：

- `POST /api/srm/suppliers`
- `PUT /api/srm/suppliers/{supplierId}`
- `POST /api/srm/suppliers/{supplierId}/submit-admission`
- `POST /api/srm/suppliers/{supplierId}/approve`
- `POST /api/srm/suppliers/{supplierId}/reject`
- `POST /api/srm/suppliers/{supplierId}/enable`
- `POST /api/srm/suppliers/{supplierId}/disable`
- `POST /api/srm/suppliers/{supplierId}/qualifications`
- `POST /api/srm/suppliers/{supplierId}/contacts`
- `POST /api/srm/suppliers/{supplierId}/bind-user`

### 4.2 询价管理

Controller：

- `SrmInquiryController`

写接口：

- `POST /api/srm/inquiries`
- `PUT /api/srm/inquiries/{inquiryId}`
- `POST /api/srm/inquiries/{inquiryId}/publish`
- `POST /api/srm/inquiries/{inquiryId}/close`
- `POST /api/srm/inquiries/{inquiryId}/cancel`

### 4.3 报价管理

Controller：

- `SrmQuotationController`

写接口：

- `POST /api/srm/quotations`
- `PUT /api/srm/quotations/{quotationId}`
- `POST /api/srm/quotations/{quotationId}/submit`
- `POST /api/srm/quotations/{quotationId}/withdraw`

### 4.4 价格对比

Controller：

- `SrmPriceCompareController`

写接口：

- `POST /api/srm/price-compare/{inquiryId}/recommend`

### 4.5 采购订单

Controller：

- `SrmPurchaseOrderController`
- `SrmOrderConfirmController`
- `SrmPurchaseOrderEventController`

写接口：

- `POST /api/srm/purchase-orders`
- `PUT /api/srm/purchase-orders/{purchaseOrderId}`
- `POST /api/srm/purchase-orders/{purchaseOrderId}/publish`
- `POST /api/srm/purchase-orders/{purchaseOrderId}/cancel`
- `POST /api/srm/purchase-orders/{purchaseOrderId}/close`
- `POST /api/srm/purchase-orders/{purchaseOrderId}/confirm`
- `POST /api/srm/purchase-orders/{purchaseOrderId}/reject`
- `POST /api/srm/purchase-orders/{purchaseOrderId}/emit-event`

### 4.6 送货通知与集成记录

Controller：

- `SrmDeliveryNoticeController`
- `SrmDeliveryIntegrationController`

写接口：

- `POST /api/srm/delivery-notices`
- `PUT /api/srm/delivery-notices/{deliveryNoticeId}`
- `POST /api/srm/delivery-notices/{deliveryNoticeId}/submit`
- `POST /api/srm/delivery-notices/{deliveryNoticeId}/cancel`
- `POST /api/srm/delivery-notices/{deliveryNoticeId}/close`
- `POST /api/srm/delivery-notices/{deliveryNoticeId}/emit-event`
- `POST /api/srm/delivery-notices/{deliveryNoticeId}/retry-integration`

### 4.7 履约、对账、发票

Controller：

- `SrmFulfillmentResultController`
- `SrmReconciliationController`
- `SrmInvoiceController`

写接口：

- `POST /api/srm/fulfillment-results`
- `POST /api/srm/fulfillment-results/mock-external-callback`
- `POST /api/srm/fulfillment-results/external-callback`
- `POST /api/srm/reconciliations`
- `POST /api/srm/reconciliations/{reconciliationId}/submit`
- `POST /api/srm/reconciliations/{reconciliationId}/supplier-confirm`
- `POST /api/srm/reconciliations/{reconciliationId}/reject`
- `POST /api/srm/reconciliations/{reconciliationId}/close`
- `POST /api/srm/invoices`
- `PUT /api/srm/invoices/{invoiceId}`
- `POST /api/srm/invoices/{invoiceId}/void`

## 5. C 类：未暴露或当前不支持

### 5.1 供应商门户写接口

Controller：

- `SrmSupplierPortalController`

当前仅发现 GET 读取接口：

- dashboard
- todos
- inquiries
- quotations
- purchase-orders
- delivery-notices
- fulfillment-results
- reconciliations
- invoices
- profile
- qualifications

未发现供应商门户命名空间下的报价提交、订单确认、送货提报、发票登记等写接口。本阶段不能把供应商门户 Real Backend 写能力声明为已完成。

### 5.2 删除类接口

SRM Controller 扫描中未发现 `@DeleteMapping`。当前不应承诺硬删除能力。

## 6. D 类：Preview Mode 已支持的写链

Preview Mode 在 mock-memory 中支持部分 SRM 写链，用于本地演示和非持久化验证。

已重点验证：

- 发票 `create -> detail -> update -> void`

此前阶段已用于联调验证的 Preview 能力包括：

- 询价、报价、价格对比。
- 采购订单与供应商确认。
- 送货通知。
- 履约反馈。
- 对账单。
- 发票登记。

这些 Preview 能力不能直接等同于 Real Backend + MySQL 的生产级写入验证。

## 7. 结论

Real Backend SRM 主流程写接口已经具备较完整的 Controller 暴露范围，但本轮没有对正式 MySQL 进行写入验证。

5.9 建议补充：

- 独立测试租户或临时测试库。
- 每个业务域至少一条成功写链。
- 状态流转校验。
- 租户隔离校验。
- 可回滚或可清理的数据策略。
