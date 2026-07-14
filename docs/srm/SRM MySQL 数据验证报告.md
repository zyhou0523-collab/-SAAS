# SRM MySQL 数据验证报告

验证日期：2026-07-14

## 数据库字符集

- 数据库：`supply_chain_saas_dev`
- 默认字符集：`utf8mb4`
- 默认排序规则：`utf8mb4_0900_ai_ci`
- MDM、Platform、SRM 表均检查为 `utf8mb4_0900_ai_ci`。

## SRM 主链路数据量

| 表 | 数量 |
| --- | ---: |
| `srm_supplier_profile` | 12 |
| `srm_inquiry` | 4 |
| `srm_quotation` | 4 |
| `srm_price_compare` | 4 |
| `srm_purchase_order` | 5 |
| `srm_order_confirm` | 4 |
| `srm_delivery_notice` | 5 |
| `srm_delivery_integration_log` | 4 |
| `srm_fulfillment_result` | 6 |
| `srm_reconciliation` | 6 |
| `srm_invoice` | 5 |

## 租户数据分布

- `srm_supplier_profile`：T10001=6，T10002=6。
- `srm_inquiry`：T10001=2，T10002=2。
- `srm_purchase_order`：T10001=3，T10002=2。
- `srm_invoice`：T10001=2，T10002=3。

## 模块授权

| 租户 | MES | SRM | WMS |
| --- | ---: | ---: | ---: |
| T10001 | 0 | 1 | 1 |
| T10002 | 1 | 1 | 0 |

## 供应商用户绑定

| 账号 | 租户 | 供应商 | 状态 |
| --- | --- | --- | --- |
| alpha_supplier | T10001 | 111001 | ENABLED |
| alpha_supplier | T10001 | 111002 | DISABLED |
| alpha_supplier_qc | T10001 | 111001 | ENABLED |
| beta_supplier | T10002 | 121001 | ENABLED |
| beta_supplier_qc | T10002 | 121001 | ENABLED |
| beta_supplier_qc | T10002 | 121002 | ENABLED |

## 结论

MySQL 数据基线满足 5.8 SRM 全链路验证要求。未执行 DDL/DML，未重建或覆盖数据库。
