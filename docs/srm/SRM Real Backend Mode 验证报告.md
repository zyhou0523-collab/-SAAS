# SRM Real Backend Mode 验证报告

验证日期：2026-07-14

## 环境

- 前端：`http://127.0.0.1:5188/?srmApiMode=real&v=58#/dashboard`
- 后端：`http://127.0.0.1:8081`
- 数据库：MySQL `supply_chain_saas_dev`
- 后端健康检查：`/api/platform/health` 可访问。

## 接口验证结果

使用 ALPHA 采购员上下文：

| 接口 | 结果 | 关键结果 |
| --- | --- | --- |
| `/api/srm/dashboard/summary` | PASS | `code=0` |
| `/api/srm/suppliers?pageNum=1&pageSize=5` | PASS | total=6 |
| `/api/srm/inquiries?pageNum=1&pageSize=5` | PASS | total=2 |
| `/api/srm/quotations?pageNum=1&pageSize=5` | PASS | total=2 |
| `/api/srm/price-compare/210002` | PASS | 有明细数据 |
| `/api/srm/purchase-orders?pageNum=1&pageSize=5` | PASS | total=3 |
| `/api/srm/order-confirms?pageNum=1&pageSize=5` | PASS | total=2 |
| `/api/srm/delivery-notices?pageNum=1&pageSize=5` | PASS | total=3 |
| `/api/srm/fulfillment-results?pageNum=1&pageSize=5` | PASS | total=3 |
| `/api/srm/reconciliations?pageNum=1&pageSize=5` | PASS | total=3 |
| `/api/srm/invoices?pageNum=1&pageSize=5` | PASS | total=2 |
| `/api/srm/supplier-portal/dashboard` | PASS | `code=0` |
| `/api/srm/module-license/current` | PASS | `code=0` |

## 登录与菜单验证

以下账号均可使用统一密码 `admin123` 登录：

- `superadmin`
- `alpha_admin`
- `alpha_buyer`
- `alpha_supplier`
- `alpha_supplier_qc`
- `beta_admin`
- `beta_buyer`
- `beta_supplier`
- `beta_supplier_qc`

供应商用户菜单仅包含：平台首页、供应商协同 SRM、文件中心、消息中心。

## 租户与供应商隔离

- ALPHA 采购员询价列表仅返回 `T10001`。
- BETA 采购员询价列表仅返回 `T10002`。
- ALPHA 供应商门户资料返回 supplierId=`111001`。
- BETA 供应商门户资料返回 supplierId=`121001`。
- ALPHA 采购员访问 BETA 采购订单详情返回 `data=null`。
- BETA 采购员访问 ALPHA 采购订单详情返回 `data=null`。

## 结论

Real Backend Mode 通过 5.8 基线验收。
