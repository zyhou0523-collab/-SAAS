# SRM 页面路由跳转规范

## 基本规范

SRM 页面统一采用“列表路由 + 动作路由”的方式组织：

- 列表：`/srm/{resource}/list`
- 新增：`/srm/{resource}/create`
- 编辑：`/srm/{resource}/edit/:id`
- 详情：`/srm/{resource}/detail/:id`
- 审核：`/srm/{resource}/audit/:id`
- 发布：`/srm/{resource}/publish/:id`
- 提交：`/srm/{resource}/submit/:id`
- 确认：`/srm/{resource}/confirm/:id`

## 当前 SRM 动态路由

| 资源 | 列表路由 | 动作路由 |
| --- | --- | --- |
| 供应商档案 | `/srm/suppliers/list` | `create`、`edit/:id`、`detail/:id` |
| 供应商准入 | `/srm/supplier-admission/list` | `detail/:id`、`audit/:id` |
| 供应商资质 | `/srm/supplier-qualifications/list` | `detail/:id`、`edit/:id` |
| 供应商用户绑定 | `/srm/supplier-users/list` | `detail/:id`、`edit/:id` |
| 询价单 | `/srm/inquiries/list` | `create`、`edit/:id`、`detail/:id`、`publish/:id` |
| 报价单 | `/srm/quotations/list` | `submit/:id`、`detail/:id` |
| 价格对比 | `/srm/price-compare/list` | `detail/:id` |
| 采购订单 | `/srm/purchase-orders/list` | `create`、`edit/:id`、`detail/:id`、`confirm/:id` |
| 订单确认 | `/srm/order-confirms/list` | `detail/:id` |
| 订单变更记录 | `/srm/order-change-records/list` | `detail/:id` |
| 送货通知 | `/srm/delivery-notices/list` | `create`、`edit/:id`、`detail/:id` |
| 集成交互记录 | `/srm/delivery-integration-records/list` | `detail/:id` |
| 履约结果 | `/srm/fulfillment-results/list` | `create`、`detail/:id` |
| 履约异常 | `/srm/fulfillment-exceptions/list` | `detail/:id` |
| 对账单 | `/srm/reconciliations/list` | `create`、`detail/:id`、`confirm/:id` |
| 发票登记 | `/srm/invoices/list` | `create`、`edit/:id`、`detail/:id` |

## 跳转约束

- 列表页行操作不得直接在当前页展开详情。
- 查看类按钮跳转到 `detail/:id`。
- 编辑类按钮跳转到 `edit/:id`。
- 审核类按钮跳转到 `audit/:id`。
- 确认类按钮跳转到 `confirm/:id`。
- 独立动作页必须显示“返回列表”按钮。
- 旧版路径保留为兼容入口，但应转向新列表路径。

