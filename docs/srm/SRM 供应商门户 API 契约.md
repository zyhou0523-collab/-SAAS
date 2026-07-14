# SRM 供应商门户 API 契约

## 供应商门户

所有接口均不接收前端传入的 `supplierId`，后端通过请求头中的用户上下文解析供应商范围。

请求头：

- `X-Tenant-Id`
- `X-User-Id`
- `X-Username`
- `X-Data-Scope`

接口：

- `GET /api/srm/supplier-portal/dashboard`
- `GET /api/srm/supplier-portal/todos`
- `GET /api/srm/supplier-portal/inquiries`
- `GET /api/srm/supplier-portal/quotations`
- `GET /api/srm/supplier-portal/purchase-orders`
- `GET /api/srm/supplier-portal/delivery-notices`
- `GET /api/srm/supplier-portal/fulfillment-results`
- `GET /api/srm/supplier-portal/reconciliations`
- `GET /api/srm/supplier-portal/invoices`
- `GET /api/srm/supplier-portal/profile`
- `GET /api/srm/supplier-portal/qualifications`

列表接口支持：

- `pageNum`
- `pageSize`
- `keyword`
- `status`

列表返回统一使用 `PageResult`。

## 模块授权

- `GET /api/srm/module-license/current`
- `GET /api/srm/module-license/features`
- `GET /api/platform/modules/current-tenant`

`module-license/current` 返回当前租户 SRM 模块授权、套餐、到期时间和功能清单。

## Preview API

Preview API 地址：

- `http://127.0.0.1:8080/api/srm/supplier-portal/dashboard`
- `http://127.0.0.1:8080/api/srm/module-license/current`

Real Backend 地址：

- `http://127.0.0.1:8081/api/srm/supplier-portal/dashboard`
- `http://127.0.0.1:8081/api/srm/module-license/current`
