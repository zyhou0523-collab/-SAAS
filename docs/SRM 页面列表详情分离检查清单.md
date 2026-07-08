# SRM 页面列表详情分离检查清单

## 检查原则

列表页允许出现：

- 页面标题
- 查询区域
- 工具按钮
- 数据表格
- 分页区域
- 行操作按钮

列表页不允许出现：

- 详情表单
- 明细行展开面板
- 审核记录面板
- 确认记录面板
- 对账/发票/履约明细面板
- 与当前列表同屏平铺的大块业务详情

## SRM 页面检查结果

| 页面 | 列表页状态 | 独立详情/动作页状态 |
| --- | --- | --- |
| SRM 工作台 | 不适用 | 保持仪表盘结构 |
| 供应商档案 | 已分离 | `/srm/suppliers/detail/:id`、`/srm/suppliers/edit/:id` |
| 供应商准入 | 已分离 | `/srm/supplier-admission/detail/:id`、`/srm/supplier-admission/audit/:id` |
| 供应商资质 | 已分离 | `/srm/supplier-qualifications/detail/:id`、`/srm/supplier-qualifications/edit/:id` |
| 供应商用户绑定 | 已分离 | `/srm/supplier-users/detail/:id`、`/srm/supplier-users/edit/:id` |
| 询价单管理 | 已分离 | `/srm/inquiries/detail/:id` |
| 报价单管理 | 已分离 | `/srm/quotations/detail/:id`、`/srm/quotations/submit/:id` |
| 价格对比 | 已分离 | `/srm/price-compare/detail/:id` |
| 采购订单 | 已分离 | `/srm/purchase-orders/detail/:id`、`/srm/purchase-orders/confirm/:id` |
| 订单确认 | 已分离 | `/srm/order-confirms/detail/:id` |
| 订单变更记录 | 已分离 | `/srm/order-change-records/detail/:id` |
| 供应商送货单 | 已分离 | `/srm/delivery-notices/detail/:id`、`/srm/delivery-notices/edit/:id` |
| WMS/集成交互记录 | 已分离 | `/srm/delivery-integration-records/detail/:id` |
| 履约结果 | 已分离 | `/srm/fulfillment-results/detail/:id` |
| 履约异常 | 已分离 | `/srm/fulfillment-exceptions/detail/:id` |
| 对账单 | 已分离 | `/srm/reconciliations/detail/:id`、`/srm/reconciliations/confirm/:id` |
| 发票登记 | 已分离 | `/srm/invoices/detail/:id`、`/srm/invoices/edit/:id` |

## 抽查验证

离线渲染抽查显示以下列表页 `detail-grid` 数量为 0：

- `/srm/order-confirms/list`
- `/srm/inquiries/list`
- `/srm/delivery-notices/list`
- `/srm/reconciliations/list`
- `/srm/supplier-qualifications/list`

对应详情页均可匹配动态路由，并包含返回列表路径。

