# SRM 供应商数据隔离复测报告

验收日期：2026-07-14

## 1. MySQL 绑定关系

`srm_supplier_user` 当前有效绑定：

| 用户 | 租户 | supplier_id |
| --- | --- | --- |
| `alpha_supplier` | `T10001` | `111001` |
| `alpha_supplier_qc` | `T10001` | `111001` |
| `beta_supplier` | `T10002` | `121001` |
| `beta_supplier_qc` | `T10002` | `121001,121002` |

## 2. Real Backend API 复测

`alpha_supplier`：

- dashboard：supplierIds = `111001`
- todos：total = 3
- quotations：supplierId = `111001`
- purchase-orders：supplierId = `111001`
- delivery-notices：supplierId = `111001`
- fulfillment-results：supplierId = `111001`
- reconciliations：supplierId = `111001`
- invoices：supplierId = `111001`
- qualifications：supplierId = `111001`

`beta_supplier`：

- dashboard：supplierIds = `121001`
- todos：total = 1
- quotations：supplierId = `121001`
- purchase-orders：supplierId = `121001`
- delivery-notices：supplierId = `121001`
- fulfillment-results：supplierId = `121001`
- reconciliations：supplierId = `121001`
- invoices：supplierId = `121001`
- qualifications：supplierId = `121001`

`beta_supplier_qc`：

- dashboard：supplierIds = `121001,121002`
- qualifications：supplierId = `121001,121002`
- purchase-orders：当前 demo 数据仅覆盖 `121001`

## 3. 隔离结论

- alpha 供应商不能看到 beta 供应商数据。
- beta 供应商不能看到 alpha 供应商数据。
- 多供应商绑定用户可查看绑定范围内的数据。
- 后端隔离基于 `tenant_id + supplier_id`，不是前端隐藏。

结论：供应商数据隔离通过。
