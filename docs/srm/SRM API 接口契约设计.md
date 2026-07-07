# SRM API 接口契约设计

制定日期：2026-07-07

## 基础约定

SRM API 统一使用：

```text
/api/srm/**
```

统一响应结构：

```json
{
  "code": 0,
  "message": "ok",
  "data": {},
  "timestamp": "2026-07-07T00:00:00.000Z"
}
```

分页响应：

```json
{
  "code": 0,
  "message": "ok",
  "data": {
    "list": [],
    "total": 0,
    "pageNum": 1,
    "pageSize": 10
  },
  "timestamp": "2026-07-07T00:00:00.000Z"
}
```

tenant_id 规则：

- Preview Mode 可以通过当前登录演示用户上下文识别租户。
- Real Backend Mode 必须从 token claims 或后端租户上下文解析。
- 前端传入的 `tenant_id` 只能用于平台超级管理员显式跨租户场景，普通用户请求中不得信任。

supplier_id 规则：

- 供应商门户接口必须按 `tenant_id + supplier_id` 隔离。
- supplier_id 来自 `srm_supplier_user` 绑定关系，不能信任前端自由传入。

## 接口契约清单

| 模块 | 方法与路径 | 请求参数 | 响应结构 | tenant_id | supplier_id 隔离 | Mock API | Controller 方法 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 供应商管理 | `GET /api/srm/suppliers` | `pageNum,pageSize,keyword,status,level` | 分页供应商档案 | 必须 | 否 | `preview-api.mjs#getSrmSuppliers` | `SrmSupplierController.list` |
| 供应商管理 | `GET /api/srm/suppliers/{supplierId}` | `supplierId` | 供应商档案详情 | 必须 | 供应商用户必须校验 | `getSrmSupplierDetail` | `SrmSupplierController.detail` |
| 供应商管理 | `POST /api/srm/suppliers/profile` | SRM 扩展档案 | 新建结果 | 必须 | 否 | `createSrmSupplierProfile` | `SrmSupplierController.createProfile` |
| 供应商管理 | `PUT /api/srm/suppliers/profile/{id}` | SRM 扩展档案 | 更新结果 | 必须 | 否 | `updateSrmSupplierProfile` | `SrmSupplierController.updateProfile` |
| 供应商管理 | `PATCH /api/srm/suppliers/{supplierId}/status` | `status,reason` | 状态更新结果 | 必须 | 否 | `changeSrmSupplierStatus` | `SrmSupplierController.changeStatus` |
| 供应商准入 | `GET /api/srm/supplier-admissions` | `pageNum,pageSize,admissionNo,supplierId,status` | 分页准入记录 | 必须 | 供应商用户仅本人 | `getSrmAdmissions` | `SrmSupplierAdmissionController.list` |
| 供应商准入 | `POST /api/srm/supplier-admissions` | 准入申请 | 准入单 | 必须 | 可选 | `createSrmAdmission` | `SrmSupplierAdmissionController.create` |
| 供应商准入 | `POST /api/srm/supplier-admissions/{id}/submit` | `id` | 提交结果 | 必须 | 可选 | `submitSrmAdmission` | `SrmSupplierAdmissionController.submit` |
| 供应商准入 | `POST /api/srm/supplier-admissions/{id}/approve` | `approveResult,comment` | 审核结果 | 必须 | 否 | `approveSrmAdmission` | `SrmSupplierAdmissionController.approve` |
| 供应商资质 | `GET /api/srm/supplier-qualifications` | `supplierId,qualificationType,status,expireBefore` | 分页资质 | 必须 | 供应商用户仅本人 | `getSrmQualifications` | `SrmSupplierQualificationController.list` |
| 供应商资质 | `POST /api/srm/supplier-qualifications` | 资质信息、`fileId` | 新建结果 | 必须 | 供应商用户仅本人 | `createSrmQualification` | `SrmSupplierQualificationController.create` |
| 供应商资质 | `PUT /api/srm/supplier-qualifications/{id}` | 资质信息 | 更新结果 | 必须 | 供应商用户仅本人 | `updateSrmQualification` | `SrmSupplierQualificationController.update` |
| 供应商资质 | `PATCH /api/srm/supplier-qualifications/{id}/status` | `status` | 状态更新 | 必须 | 供应商用户仅本人 | `changeSrmQualificationStatus` | `SrmSupplierQualificationController.changeStatus` |
| 询价单 | `GET /api/srm/inquiries` | `inquiryNo,keyword,status,buyerId,dateRange` | 分页询价单 | 必须 | 门户接口另行隔离 | `getSrmInquiries` | `SrmInquiryController.list` |
| 询价单 | `GET /api/srm/inquiries/{id}` | `id` | 询价单详情和行 | 必须 | 供应商用户仅被邀请 | `getSrmInquiryDetail` | `SrmInquiryController.detail` |
| 询价单 | `POST /api/srm/inquiries` | 询价单头、行、邀请供应商 | 新建结果 | 必须 | 否 | `createSrmInquiry` | `SrmInquiryController.create` |
| 询价单 | `POST /api/srm/inquiries/{id}/publish` | `id` | 发布结果 | 必须 | 否 | `publishSrmInquiry` | `SrmInquiryController.publish` |
| 询价单 | `POST /api/srm/inquiries/{id}/close` | `reason` | 关闭结果 | 必须 | 否 | `closeSrmInquiry` | `SrmInquiryController.close` |
| 报价单 | `GET /api/srm/quotations` | `quotationNo,inquiryNo,supplierId,status` | 分页报价单 | 必须 | 供应商用户仅本人 | `getSrmQuotations` | `SrmQuotationController.list` |
| 报价单 | `GET /api/srm/quotations/{id}` | `id` | 报价单详情和行 | 必须 | 供应商用户仅本人 | `getSrmQuotationDetail` | `SrmQuotationController.detail` |
| 报价单 | `POST /api/srm/quotations` | 报价头和行 | 新建报价 | 必须 | 供应商用户仅本人 | `createSrmQuotation` | `SrmQuotationController.create` |
| 报价单 | `POST /api/srm/quotations/{id}/submit` | `id` | 提交结果 | 必须 | 供应商用户仅本人 | `submitSrmQuotation` | `SrmQuotationController.submit` |
| 报价单 | `POST /api/srm/quotations/{id}/review` | `reviewResult,comment` | 审核结果 | 必须 | 否 | `reviewSrmQuotation` | `SrmQuotationController.review` |
| 价格对比 | `GET /api/srm/price-compares` | `inquiryNo,status` | 分页比价 | 必须 | 否 | `getSrmPriceCompares` | `SrmPriceCompareController.list` |
| 价格对比 | `GET /api/srm/price-compares/{inquiryId}` | `inquiryId` | 比价矩阵 | 必须 | 否 | `getSrmPriceCompareDetail` | `SrmPriceCompareController.detail` |
| 价格对比 | `POST /api/srm/price-compares/{inquiryId}/recommend` | `supplierId,reason` | 推荐结果 | 必须 | 否 | `recommendSrmSupplier` | `SrmPriceCompareController.recommend` |
| 采购订单 | `GET /api/srm/purchase-orders` | `poNo,supplierId,status,confirmStatus` | 分页采购订单 | 必须 | 供应商用户仅本人 | `getSrmPurchaseOrders` | `SrmPurchaseOrderController.list` |
| 采购订单 | `GET /api/srm/purchase-orders/{id}` | `id` | 订单详情和行 | 必须 | 供应商用户仅本人 | `getSrmPurchaseOrderDetail` | `SrmPurchaseOrderController.detail` |
| 采购订单 | `POST /api/srm/purchase-orders/sync` | 外部订单数据或查询条件 | 同步结果 | 必须 | 否 | `syncSrmPurchaseOrders` | `SrmPurchaseOrderController.sync` |
| 采购订单 | `POST /api/srm/purchase-orders/{id}/publish` | `id` | 发布给供应商 | 必须 | 否 | `publishSrmPurchaseOrder` | `SrmPurchaseOrderController.publish` |
| 订单确认 | `GET /api/srm/order-confirms` | `poNo,supplierId,confirmStatus` | 分页确认记录 | 必须 | 供应商用户仅本人 | `getSrmOrderConfirms` | `SrmOrderConfirmController.list` |
| 订单确认 | `POST /api/srm/purchase-orders/{id}/confirm` | `confirmLines,comment` | 确认结果 | 必须 | 供应商用户仅本人 | `confirmSrmOrder` | `SrmOrderConfirmController.confirm` |
| 订单确认 | `POST /api/srm/purchase-orders/{id}/reject` | `reason` | 拒绝结果 | 必须 | 供应商用户仅本人 | `rejectSrmOrder` | `SrmOrderConfirmController.reject` |
| 送货单 | `GET /api/srm/delivery-notices` | `deliveryNo,poNo,supplierId,status,wmsSyncStatus` | 分页送货单 | 必须 | 供应商用户仅本人 | `getSrmDeliveryNotices` | `SrmDeliveryNoticeController.list` |
| 送货单 | `GET /api/srm/delivery-notices/{id}` | `id` | 送货单详情和行 | 必须 | 供应商用户仅本人 | `getSrmDeliveryNoticeDetail` | `SrmDeliveryNoticeController.detail` |
| 送货单 | `POST /api/srm/delivery-notices` | 送货头和行 | 新建送货单 | 必须 | 供应商用户仅本人 | `createSrmDeliveryNotice` | `SrmDeliveryNoticeController.create` |
| 送货单 | `POST /api/srm/delivery-notices/{id}/submit` | `id` | 提交结果 | 必须 | 供应商用户仅本人 | `submitSrmDeliveryNotice` | `SrmDeliveryNoticeController.submit` |
| WMS 同步 | `POST /api/srm/delivery-notices/{id}/sync-wms` | `id` | 同步结果 | 必须 | 否 | `syncSrmDeliveryToWms` | `SrmWmsSyncController.syncDelivery` |
| WMS 同步 | `GET /api/srm/wms-sync-logs` | `deliveryNo,syncStatus,dateRange` | 分页同步日志 | 必须 | 供应商用户仅本人可查相关送货 | `getSrmWmsSyncLogs` | `SrmWmsSyncController.listLogs` |
| 收货结果 | `GET /api/srm/receipt-results` | `receiptNo,deliveryNo,supplierId,status` | 分页收货结果 | 必须 | 供应商用户仅本人 | `getSrmReceiptResults` | `SrmReceiptResultController.list` |
| 收货结果 | `GET /api/srm/receipt-results/{id}` | `id` | 收货结果详情和行 | 必须 | 供应商用户仅本人 | `getSrmReceiptResultDetail` | `SrmReceiptResultController.detail` |
| 收货结果 | `POST /api/srm/receipt-results/import-wms` | WMS 回传数据 | 导入结果 | 必须 | 否 | `importSrmWmsReceipt` | `SrmReceiptResultController.importFromWms` |
| 对账单 | `GET /api/srm/reconciliations` | `reconciliationNo,supplierId,status,period` | 分页对账单 | 必须 | 供应商用户仅本人 | `getSrmReconciliations` | `SrmReconciliationController.list` |
| 对账单 | `POST /api/srm/reconciliations/generate` | `supplierId,periodStart,periodEnd` | 生成对账单 | 必须 | 否 | `generateSrmReconciliation` | `SrmReconciliationController.generate` |
| 对账单 | `POST /api/srm/reconciliations/{id}/confirm` | `comment` | 确认结果 | 必须 | 供应商用户仅本人或财务 | `confirmSrmReconciliation` | `SrmReconciliationController.confirm` |
| 发票登记 | `GET /api/srm/invoices` | `invoiceNo,supplierId,status` | 分页发票 | 必须 | 供应商用户仅本人 | `getSrmInvoices` | `SrmInvoiceController.list` |
| 发票登记 | `POST /api/srm/invoices` | 发票信息、`fileId` | 登记结果 | 必须 | 供应商用户仅本人 | `createSrmInvoice` | `SrmInvoiceController.create` |
| 发票登记 | `POST /api/srm/invoices/{id}/review` | `reviewResult,comment` | 财务审核结果 | 必须 | 否 | `reviewSrmInvoice` | `SrmInvoiceController.review` |
| 供应商门户 | `GET /api/srm/portal/workbench` | 无 | 门户待办和指标 | 必须 | 必须 | `getSrmPortalWorkbench` | `SrmPortalController.workbench` |
| 供应商门户 | `GET /api/srm/portal/pending-orders` | `pageNum,pageSize` | 待确认订单 | 必须 | 必须 | `getSrmPortalPendingOrders` | `SrmPortalController.pendingOrders` |
| 供应商门户 | `GET /api/srm/portal/pending-inquiries` | `pageNum,pageSize` | 待报价询价 | 必须 | 必须 | `getSrmPortalPendingInquiries` | `SrmPortalController.pendingInquiries` |
| 供应商门户 | `GET /api/srm/portal/my-quotations` | `pageNum,pageSize,status` | 我的报价 | 必须 | 必须 | `getSrmPortalMyQuotations` | `SrmPortalController.myQuotations` |
| 供应商门户 | `GET /api/srm/portal/my-deliveries` | `pageNum,pageSize,status` | 我的送货单 | 必须 | 必须 | `getSrmPortalMyDeliveries` | `SrmPortalController.myDeliveries` |
| 供应商门户 | `GET /api/srm/portal/my-receipts` | `pageNum,pageSize,status` | 我的收货结果 | 必须 | 必须 | `getSrmPortalMyReceipts` | `SrmPortalController.myReceipts` |
| 供应商门户 | `GET /api/srm/portal/my-reconciliations` | `pageNum,pageSize,status` | 我的对账单 | 必须 | 必须 | `getSrmPortalMyReconciliations` | `SrmPortalController.myReconciliations` |

## Controller 命名建议

```text
SrmSupplierController
SrmSupplierAdmissionController
SrmSupplierQualificationController
SrmInquiryController
SrmQuotationController
SrmPriceCompareController
SrmPurchaseOrderController
SrmOrderConfirmController
SrmDeliveryNoticeController
SrmWmsSyncController
SrmReceiptResultController
SrmReconciliationController
SrmInvoiceController
SrmPortalController
```

## Preview API 要求

Preview API 必须：

- 使用同一 `/api/srm/**` 路径。
- 返回同一响应结构。
- 提供租户 A 和租户 B 演示数据。
- 对供应商门户接口模拟 supplier_id 隔离。
- 对状态动作接口返回状态变化结果。

## Real Backend 要求

真实后端必须：

- 校验租户 SRM 模块授权。
- 校验角色菜单和按钮权限。
- 从后端上下文获取 `tenant_id`。
- 从 `srm_supplier_user` 获取供应商用户 supplier_id 范围。
- 写入操作日志。
- WMS、ERP、SAP 等外部同步写入接口日志。
