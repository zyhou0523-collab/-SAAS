# SRM 模块独立授权复测报告

验收日期：2026-07-14

## 1. MySQL 授权数据

`platform_tenant_module` 复测结果：

| 租户 | SRM | WMS | MES |
| --- | --- | --- | --- |
| `T10001` | 已开通 | 已开通 | 未开通 |
| `T10002` | 已开通 | 未开通 | 已开通 |

`srm_module_config` 复测结果：

- `supplier.portal.enabled = true`
- `supplier.portal.features = quotation,orderConfirm,deliveryNotice,fulfillment,reconciliation,invoice`

## 2. API 复测

- `/api/srm/module-license/current`：返回 200。
- `/api/srm/module-license/features`：返回 200。
- `alpha_supplier`：套餐为专业版，features 数量 9。
- `beta_supplier`：套餐为旗舰版，features 数量 9。
- `beta_supplier_qc`：套餐为旗舰版，授权状态 enabled=true。

## 3. 独立性结论

- `T10002` 未开通 WMS，但 SRM 供应商门户可用。
- `T10001` 未开通 MES，但 SRM 供应商门户可用。
- 供应商门户页面和 API 不要求必须开通 WMS/MES/OA。
- SRM 与其他模块通过模块授权、标准接口和集成中心边界解耦。

结论：SRM 模块独立授权通过。
