# SRM Real Backend 写接口验证清单

## 验证环境

- Real Backend：`http://127.0.0.1:8081`
- 数据库：`supply_chain_saas_dev`
- 租户：`T10001`
- 操作人：`alpha_buyer`
- 测试数据前缀：`TEST_5_9_1`

## 验证结果

| 场景 | 接口 | 结果 |
| --- | --- | --- |
| 询价新增 | `POST /api/srm/inquiries` | 通过 |
| 询价读回 | `GET /api/srm/inquiries/{id}` | 通过 |
| 询价编辑 | `PUT /api/srm/inquiries/{id}` | 通过 |
| 询价发布 | `POST /api/srm/inquiries/{id}/publish` | 通过 |
| 报价新增 | `POST /api/srm/quotations` | 通过 |
| 报价读回 | `GET /api/srm/quotations/{id}` | 通过 |
| 报价提交 | `POST /api/srm/quotations/{id}/submit` | 通过 |
| 采购订单新增 | `POST /api/srm/purchase-orders` | 通过 |
| 采购订单读回 | `GET /api/srm/purchase-orders/{id}` | 通过 |
| 采购订单编辑 | `PUT /api/srm/purchase-orders/{id}` | 通过 |
| 采购订单发布 | `POST /api/srm/purchase-orders/{id}/publish` | 通过 |
| 送货通知新增 | `POST /api/srm/delivery-notices` | 通过 |
| 送货通知读回 | `GET /api/srm/delivery-notices/{id}` | 通过 |
| 送货通知提交 | `POST /api/srm/delivery-notices/{id}/submit` | 通过 |
| 履约结果新增 | `POST /api/srm/fulfillment-results` | 通过 |
| 履约结果读回 | `GET /api/srm/fulfillment-results/{id}` | 通过 |
| 对账单新增 | `POST /api/srm/reconciliations` | 通过 |
| 对账单读回 | `GET /api/srm/reconciliations/{id}` | 通过 |
| 对账单关闭 | `POST /api/srm/reconciliations/{id}/close` | 通过 |
| 发票新增 | `POST /api/srm/invoices` | 通过 |
| 发票读回 | `GET /api/srm/invoices/{id}` | 通过 |
| 发票编辑 | `PUT /api/srm/invoices/{id}` | 通过 |
| 发票作废 | `POST /api/srm/invoices/{id}/void` | 通过 |

## 本轮测试主键

- 询价：`220004`
- 报价：`320003`
- 采购订单：`620003`
- 送货通知：`195910101`
- 履约结果：`195910201`
- 对账单：`195910301`
- 发票：`195910401`

上述测试数据已在验证后清理。
