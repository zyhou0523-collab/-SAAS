# SRM 询报价 API 契约

## 询价接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/srm/inquiries` | 查询询价单列表 |
| GET | `/api/srm/inquiries/{id}` | 查询询价单详情 |
| POST | `/api/srm/inquiries` | 创建询价单 |
| PUT | `/api/srm/inquiries/{id}` | 编辑询价单 |
| POST | `/api/srm/inquiries/{id}/publish` | 发布询价单 |
| POST | `/api/srm/inquiries/{id}/close` | 关闭询价单 |
| POST | `/api/srm/inquiries/{id}/cancel` | 取消询价单 |
| GET | `/api/srm/inquiries/{id}/suppliers` | 查询参与供应商 |

## 报价接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/srm/quotations` | 查询报价单列表 |
| GET | `/api/srm/quotations/{id}` | 查询报价单详情 |
| POST | `/api/srm/quotations` | 创建报价单 |
| PUT | `/api/srm/quotations/{id}` | 编辑报价单 |
| POST | `/api/srm/quotations/{id}/submit` | 提交报价 |
| POST | `/api/srm/quotations/{id}/withdraw` | 撤回报价 |

## 价格对比接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/srm/price-compare/{inquiryId}` | 查询价格对比 |
| POST | `/api/srm/price-compare/{inquiryId}/recommend` | 推荐供应商和价格 |

## 上下文要求

Preview Mode 支持通过请求头模拟：
- `X-Tenant-Id`
- `X-Username`
- `X-User-Id`
- `X-Data-Scope: SUPPLIER`

Real Backend Mode 必须从认证 token 和平台租户上下文解析 `tenant_id`、用户、角色、数据范围，不能信任前端自传的租户或供应商范围。
