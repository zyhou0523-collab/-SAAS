# SRM 列表分页规范说明

## 前端规范

- 默认页码：`pageNum = 1`。
- 默认每页条数：`pageSize = 10`。
- 可选每页条数：`10 / 20 / 50 / 100`。
- 分页状态按页面维度保存在 `localStorage`：`supply-chain-saas-platform.pagination`。
- 翻页按钮支持上一页、下一页、页码直达。
- 当数据总数变化导致当前页超出最大页时，自动回退到最后一页。

## 本轮接入页面

- 供应商档案、准入、资质、供应商用户绑定。
- 询价、报价、价格对比。
- 采购订单、订单确认、订单变更记录。
- 送货通知、对外交互记录。
- 履约结果、履约异常、对账单、发票登记。

## 后端接口建议

后续 Real Backend Mode 列表接口建议统一支持：

- 请求参数：`pageNum`、`pageSize`。
- 响应字段：`rows`、`total`、`pageNum`、`pageSize`。
- 查询/重置后页码回到第一页。

本轮 Preview Mode 仍以前端 mock-memory 数据分页，不改变现有 API。
