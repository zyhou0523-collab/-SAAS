# SRM Preview 发票写链修复或降级说明

## 1. 问题现象

Preview API 发票写接口在创建发票时返回 500。

复现接口：

- `POST http://127.0.0.1:18080/api/srm/invoices`

复现请求使用 Preview mock-memory，不连接 MySQL。

## 2. 根因判断

根因不是数据库字符集、不是正式后端接口、也不是前端页面表单字段问题，而是 Preview mock 数据增强函数递归展开错误。

问题文件：

- `frontend/src/mock/srm/fulfillment-settlement-data.js`

具体原因：

- JavaScript 的 `Array.prototype.map` 会向回调传入 `(item, index, array)`。
- 当前代码中存在 `map(enrichInvoice)`、`map(enrichReconciliation)`、`map(enrichFulfillmentResult)`。
- 这些增强函数的第二参数是 `withChildren`。
- 当数组下标为 `1`、`2` 等 truthy 值时，函数误以为需要展开子对象。
- `enrichInvoice(invoice, true)` 会关联 reconciliation。
- `enrichReconciliation(reconciliation, true)` 又会关联 invoices。
- 两者互相展开，最终触发 `RangeError: Maximum call stack size exceeded`。

## 3. 修复方式

修复策略为保持现有 mock 数据结构不变，只修正增强函数调用方式。

已执行修复：

- 将 `map(enrichFulfillmentResult)` 改为 `map((item) => enrichFulfillmentResult(item))`。
- 将 `map(enrichReconciliation)` 改为 `map((item) => enrichReconciliation(item))`。
- 将 `map(enrichInvoice)` 改为 `map((item) => enrichInvoice(item))`。
- 发票详情关联 reconciliation 时，改为 `enrichReconciliation(reconciliation, false)`，避免循环展开 invoices。

## 4. 是否降级

未降级。

本轮选择修复 Preview 发票写链，而不是把发票写能力标记为不可用。修复后 Preview API 仍支持发票创建、详情读取、更新、作废的基础链路。

## 5. 验证结果

### 5.1 语法检查

执行结果：

- `node --check frontend/src/mock/srm/fulfillment-settlement-data.js`：通过。

### 5.2 直接函数验证

验证链路：

- 创建发票。
- 查询发票详情。
- 更新发票金额。
- 作废发票。

结果：

- create：成功。
- detail：成功。
- update：成功。
- void：成功。

### 5.3 HTTP Preview API 验证

验证地址：

- `http://127.0.0.1:18080/api/srm/invoices`

验证链路：

- `GET /api/srm/invoices`
- `POST /api/srm/invoices`
- `GET /api/srm/invoices/{invoiceId}`
- `PUT /api/srm/invoices/{invoiceId}`
- `POST /api/srm/invoices/{invoiceId}/void`

结果：

- 全部返回 `code=0`。
- 未再出现 500。

### 5.4 数据隔离验证

Preview API 使用 mock-memory。完成验证后已重启 Preview API，临时测试发票不会持久保留。

MySQL 表计数未因本轮 Preview 写链验证变化。

## 6. 后续建议

- Preview mock 数据增强函数不应直接作为 `map` 回调，除非函数签名明确只接收数组元素。
- 涉及父子对象双向关联时，详情接口可以展开一层关联，但不应无限递归展开。
- 5.9 可补充一条 Preview 写链自动化用例，覆盖发票 `create -> detail -> update -> void`。
