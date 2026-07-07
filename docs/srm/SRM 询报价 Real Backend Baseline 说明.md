# SRM 询报价 Real Backend Baseline 说明

## 后端代码骨架

Controller：
- `SrmInquiryController`
- `SrmQuotationController`
- `SrmPriceCompareController`

Service：
- `SrmInquiryService`
- `SrmQuotationService`
- `SrmPriceCompareService`

Mapper：
- `SrmInquiryMapper`
- `SrmInquiryLineMapper`
- `SrmInquirySupplierMapper`
- `SrmQuotationMapper`
- `SrmQuotationLineMapper`
- `SrmPriceCompareMapper`

Domain/DTO/VO：
- 已按询价、报价、价格对比拆分，保留 tenant_id 和 supplier_id 数据隔离字段。

## 当前状态

本阶段完成真实后端代码骨架、SQL schema、demo data 和 migration 文件。由于当前环境未识别 JDK、Maven、MySQL、Docker，尚未完成运行态验证。

## 后续正式接入要求

- 接入平台统一登录和 tenant 上下文。
- 接入 MyBatis SQL/XML 或注解 SQL。
- 接入编码规则生成询价单号和报价单号。
- 接入操作日志记录发布、提交报价、撤回、推荐、关闭。
- 接入接口日志用于未来 ERP/SAP 价格同步。
- 在采购订单阶段引用 `inquiry_id`、`quotation_id` 和 `price_compare_id`。
