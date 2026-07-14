# SRM TEST_5_9_1 测试数据清理报告

## 清理策略

验证完成后按子表到主表顺序清理 `TEST_5_9_1` 数据，避免污染 ALPHA/BETA 演示主链路。

清理范围仅包含：

- 单号以 `TEST_5_9_1` 开头的数据
- 备注包含 `TEST_5_9_1` 的报价测试数据
- 本轮固定测试 ID：`195910101`、`195910201`、`195910301`、`195910401`

## 清理后主表残留检查

| 表 | 总量 | TEST_5_9_1 残留 |
| --- | ---: | ---: |
| `srm_inquiry` | 4 | 0 |
| `srm_quotation` | 4 | 0 |
| `srm_purchase_order` | 5 | 0 |
| `srm_delivery_notice` | 5 | 0 |
| `srm_fulfillment_result` | 6 | 0 |
| `srm_reconciliation` | 6 | 0 |
| `srm_invoice` | 5 | 0 |

## 结论

`TEST_5_9_1` 真实 MySQL 测试数据已清理。ALPHA/BETA demo 主数据和演示单据未被污染。

Preview API 发票写链验证使用 mock-memory。验证后已重启 `18080` Preview API，内存态测试记录已恢复为初始化基线。
