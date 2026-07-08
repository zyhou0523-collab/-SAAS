# SRM 真实接口验证清单

## 环境

- WEB：`http://127.0.0.1:5188`
- Preview API：`http://127.0.0.1:8080`
- Real Backend API：`http://127.0.0.1:8081`
- MySQL：`supply_chain_saas_dev`
- 当前分支：`release/saas-platform-srm-stage5.6-ui`
- 当前 commit：`bb1f3c4d7898ef9e57523aac20d044986c970df5`

## 健康检查

| 项目 | 地址 | 结果 |
| --- | --- | --- |
| Real Backend | `GET http://127.0.0.1:8081/api/platform/health` | 200, `UP` |
| Preview API | `http://127.0.0.1:8080` | 端口在线 |
| WEB | `http://127.0.0.1:5188` | 端口在线 |

## 列表接口

| 模块 | API | 结果 |
| --- | --- | --- |
| SRM 工作台 | `GET /api/srm/dashboard/summary` | 通过 |
| 供应商管理 | `GET /api/srm/suppliers` | 通过 |
| 询价单 | `GET /api/srm/inquiries` | 通过 |
| 报价单 | `GET /api/srm/quotations` | 通过 |
| 价格对比 | `GET /api/srm/price-compare` | 通过 |
| 采购订单 | `GET /api/srm/purchase-orders` | 通过 |
| 订单确认 | `GET /api/srm/order-confirms` | 通过 |
| 送货通知 | `GET /api/srm/delivery-notices` | 通过 |
| 履约结果 | `GET /api/srm/fulfillment-results` | 通过 |
| 对账单 | `GET /api/srm/reconciliations` | 通过 |
| 发票登记 | `GET /api/srm/invoices` | 通过 |
| 对外交互记录 | `GET /api/srm/delivery-integration/1110003/records` | 通过 |

## 详情接口

| 模块 | API | 结果 |
| --- | --- | --- |
| 供应商详情 | `GET /api/srm/suppliers/111006` | 通过 |
| 询价详情 | `GET /api/srm/inquiries/210002` | 通过 |
| 报价详情 | `GET /api/srm/quotations/310002` | 通过 |
| 采购订单详情 | `GET /api/srm/purchase-orders/610003` | 通过 |
| 订单确认详情 | `GET /api/srm/order-confirms/810003` | 通过 |
| 送货通知详情 | `GET /api/srm/delivery-notices/1110003` | 通过 |
| 履约结果详情 | `GET /api/srm/fulfillment-results/1410003` | 通过 |
| 对账单详情 | `GET /api/srm/reconciliations/1610003` | 通过 |
| 发票详情 | `GET /api/srm/invoices/1810002` | 通过 |
| 价格对比详情 | `GET /api/srm/price-compare/210001` | 通过 |

## 数据量抽检

当前库中已识别演示数据：

- `mdm_supplier`：3
- `srm_supplier_profile`：12
- `srm_inquiry`：4
- `srm_quotation`：4
- `srm_purchase_order`：5
- `srm_delivery_notice`：5
- `srm_fulfillment_result`：6
- `srm_reconciliation`：6
- `srm_invoice`：5

## 待继续验证

- POST/PUT 操作类接口仍需单独用测试数据验证。
- 供应商门户 `X-Data-Scope: SUPPLIER` 强隔离仍需补专项用例。
- 详情接口的明细集合装配仍需完善。

