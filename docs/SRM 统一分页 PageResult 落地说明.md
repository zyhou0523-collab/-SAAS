# SRM 统一分页 PageResult 落地说明

## 后端结构

新增 `PageResult<T>`，字段：

- `list`
- `total`
- `pageNum`
- `pageSize`

默认 `pageNum=1`，`pageSize=10`，最大 `pageSize=100`。

## 已统一接口

- `/api/srm/suppliers`
- `/api/srm/inquiries`
- `/api/srm/quotations`
- `/api/srm/purchase-orders`
- `/api/srm/order-confirms`
- `/api/srm/delivery-notices`
- `/api/srm/fulfillment-results`
- `/api/srm/reconciliations`
- `/api/srm/invoices`

## 验证结果

以上接口在 Real Backend 8081 抽检均返回 `code=0`，`data.list/total/pageNum/pageSize` 结构正常。
