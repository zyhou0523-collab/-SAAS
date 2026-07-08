# SRM 履约对账开票 Real Backend Baseline 说明

## 后端骨架

新增 Controller：

- `SrmFulfillmentResultController`
- `SrmReconciliationController`
- `SrmInvoiceController`

新增 Service、Mapper、Domain、DTO、VO 位于 `backend/module-srm/src/main/java/com/supplychain/saas/module/srm`。

## API 路径

- `/api/srm/fulfillment-results/**`
- `/api/srm/reconciliations/**`
- `/api/srm/invoices/**`

## 真实运行态

当前环境仍未完成 JDK、Maven、MySQL、Docker 运行态验证。本轮交付为代码、SQL、migration、文档和 Preview Mode 验证。进入真实部署前必须补充：

- MyBatis XML 或注解 SQL。
- 租户拦截器强制追加 `tenant_id`。
- 供应商用户 `supplier_id` 过滤。
- 外部回写接口鉴权、签名和幂等校验。
- MySQL migration 执行验证。
