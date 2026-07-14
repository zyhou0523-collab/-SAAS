# SRM V1.0 Real Backend 写接口实写验证报告

## 1. 验证目标

本轮目标是在不污染 ALPHA/BETA 演示主链路数据的前提下，对 Real Backend Mode 的 SRM 写接口做最小范围实写验证。

验证策略：

- 使用 `TEST_5_9` 前缀构造测试单号或测试 ID。
- 优先调用新增类接口，不直接修改已有演示单据状态。
- 写入前后检查关键表总数和 `TEST_5_9` 残留。
- 如果接口返回 500，不继续扩大破坏性验证。

## 2. 运行环境

| 项目 | 结果 |
| --- | --- |
| WEB | `http://127.0.0.1:5188` 可访问 |
| Preview API | `http://127.0.0.1:18080/api/platform/health` 返回 `UP`，数据库为 `mock-memory` |
| Real Backend API | `http://127.0.0.1:8081/api/platform/health` 返回 `UP` |
| MySQL | `supply_chain_saas_dev` 可连接 |
| 验证租户 | `T10001` |
| 测试前缀 | `TEST_5_9` |

## 3. 写入前数据库基线

| 表 | 总数 | `TEST_5_9` 残留 |
| --- | ---: | ---: |
| `srm_inquiry` | 4 | 0 |
| `srm_quotation` | 4 | 0 |
| `srm_purchase_order` | 5 | 0 |
| `srm_delivery_notice` | 5 | 0 |
| `srm_fulfillment_result` | 6 | 0 |
| `srm_reconciliation` | 6 | 0 |
| `srm_invoice` | 5 | 0 |

## 4. 最小写接口探针结果

| 接口 | 方法 | 测试内容 | 结果 | traceId |
| --- | --- | --- | --- | --- |
| `/api/srm/inquiries` | POST | 新增询价 `TEST_5_9_RFQ_001` | 500 | `527c4721-b595-40b7-a336-17c973e81813` |
| `/api/srm/quotations` | POST | 新增报价 | 500 | `cb843f7e-6eca-412d-af78-2b7ffe510f9a` |
| `/api/srm/purchase-orders` | POST | 新增采购订单 `TEST_5_9_PO_001` | 500 | `7f31a98e-e601-42b5-886e-d6b3600a7d8a` |
| `/api/srm/delivery-notices` | POST | 新增送货通知 `TEST_5_9_ASN_001` | 500 | `673882e6-c174-42aa-8ce3-99d94e850e08` |
| `/api/srm/fulfillment-results` | POST | 新增履约结果 `TEST_5_9_FR_001` | 500 | `b728e572-1af3-428c-a503-0bb9943eaba5` |
| `/api/srm/reconciliations` | POST | 新增对账单 `TEST_5_9_REC_001` | 500 | `b8ef9fe1-02d9-43f1-b264-4ade4f31b526` |
| `/api/srm/invoices` | POST | 新增发票 `TEST_5_9_INV_001` | 500 | `efda0a6c-4615-4e09-a3e0-69d47ff589a0` |

## 5. 写入后数据库检查

| 表 | 总数 | `TEST_5_9` 残留 |
| --- | ---: | ---: |
| `srm_inquiry` | 4 | 0 |
| `srm_quotation` | 4 | 0 |
| `srm_purchase_order` | 5 | 0 |
| `srm_delivery_notice` | 5 | 0 |
| `srm_fulfillment_result` | 6 | 0 |
| `srm_reconciliation` | 6 | 0 |
| `srm_invoice` | 5 | 0 |

结论：

- 本轮探针未污染 ALPHA/BETA 演示数据。
- 无 `TEST_5_9` 测试数据残留。
- 无需执行删除或逻辑删除清理。

## 6. 根因判断

源码扫描结果显示：

- Controller 和 Service 已暴露写接口。
- Mapper Java 接口声明了 `insertInquiry`、`insertQuotation`、`insertPurchaseOrder`、`insertDeliveryNotice`、`insertFulfillmentResult`、`insertReconciliation`、`insertInvoice` 等方法。
- `backend/module-srm/src/main/resources/mapper/srm` 中没有发现这些方法对应的 `<insert>` statement。
- 当前仅发现 `SrmPriceCompareMapper.xml` 存在 `<insert id="upsertRecommendation">`，供应商管理 Mapper 存在部分注解式 `@Insert/@Update`。

因此，本轮 500 的主要判断为：Real Backend 写接口存在 Controller/Service 契约，但主要业务域的 MyBatis 写入 statement 尚未补齐或未加载。

## 7. 分类结论

| 范围 | 结论 |
| --- | --- |
| 询价新增/编辑/发布/取消 | 暴露接口，但新增实写 500；未通过 |
| 报价新增/提交/撤回 | 暴露接口，但新增实写 500；未通过 |
| 采购订单新增/发布/取消 | 暴露接口，但新增实写 500；未通过 |
| 送货通知新增/提交/取消 | 暴露接口，但新增实写 500；未通过 |
| 履约结果新增/回写 | 暴露接口，但新增实写 500；未通过 |
| 对账单新增/关闭 | 暴露接口，但新增实写 500；未通过 |
| 发票登记新增/作废 | 暴露接口，但新增实写 500；未通过 |
| 价格推荐 | 发现写 statement，但本轮未对演示数据做 upsert，未实写验证 |
| 供应商管理 | 存在部分注解式写入能力，本轮未纳入最小探针范围 |

## 8. 封版影响

Real Backend Mode 读链、健康检查和 MySQL 连接可用，但 SRM 主业务写链未通过实写验证。

该问题应标记为 P1 封版阻断项：不阻断 Preview 演示，但阻断 “Real Backend 写链已完成” 的正式封版声明。

## 9. 后续处理建议

1. 补齐 SRM 主要业务域 Mapper XML 的 `<insert>`、`<update>`、批量明细替换和状态流转 statement。
2. 为写接口增加集成测试，覆盖 `TEST_5_9` 或独立测试租户。
3. 将清理 SQL 纳入测试脚本，确保测试数据可回收。
4. 修复后重新执行本报告中的 7 个写接口探针。
