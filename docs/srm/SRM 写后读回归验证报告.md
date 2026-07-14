# SRM 写后读回归验证报告

## Real Backend 读接口回归

Real Backend 地址：`http://127.0.0.1:8081`

| 接口 | 结果 |
| --- | --- |
| `GET /api/srm/suppliers` | 通过 |
| `GET /api/srm/inquiries` | 通过 |
| `GET /api/srm/quotations` | 通过 |
| `GET /api/srm/price-compare` | 通过 |
| `GET /api/srm/purchase-orders` | 通过 |
| `GET /api/srm/delivery-notices` | 通过 |
| `GET /api/srm/fulfillment-results` | 通过 |
| `GET /api/srm/reconciliations` | 通过 |
| `GET /api/srm/invoices` | 通过 |
| `GET /api/srm/supplier-portal/dashboard` | 通过 |
| `GET /api/srm/module-license/current` | 通过 |

## Preview Mode 回归

Preview API 地址：`http://127.0.0.1:18080`

| 场景 | 结果 |
| --- | --- |
| `GET /api/platform/health` | 通过 |
| `GET /api/srm/price-compare` | 通过 |
| `GET /api/srm/invoices` | 通过 |
| Preview 发票新增 | 通过 |
| Preview 发票编辑 | 通过 |
| Preview 发票作废 | 通过 |

## WEB 可访问性

`http://127.0.0.1:5188` 返回 HTTP 200。

内置浏览器自动化路由验证出现超时，未取得 DOM 结果。建议在封版前人工复核 Dashboard、询价、采购订单、送货通知、发票登记页面截图。
