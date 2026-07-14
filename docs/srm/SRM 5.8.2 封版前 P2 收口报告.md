# SRM 5.8.2 封版前 P2 收口报告

## 1. 收口范围

本轮为 SRM V1.0 封版前 P2 收口，不新增业务功能，不重构模块，不覆盖数据库，不推送远程分支。

本轮重点处理：

- Preview Mode 发票写链 500 问题复现、定位、修复与回归。
- Real Backend Mode 写接口范围确认，不对正式 MySQL 执行破坏性或污染性写入。
- 截图自动化失败降级为非阻断项，并补充替代验收路径。
- 历史未提交文件归类，避免混入 5.8.2 收口提交。
- 5.9 是否可启动的封版前判断。

## 2. 当前运行基线

| 项目 | 结果 |
| --- | --- |
| 前端 WEB | `http://127.0.0.1:5188` 可访问，返回 `text/html; charset=utf-8` |
| Preview API | `http://127.0.0.1:18080/api/platform/health` 返回 `UP` |
| Real Backend | `http://127.0.0.1:8081/api/platform/health` 返回 `UP` |
| Preview 数据源 | mock-memory |
| Real Backend 数据源 | MySQL |
| MySQL 数据污染 | 本轮未向 Real Backend 执行 SRM 写接口 |

## 3. P2 问题处理结果

### 3.1 Preview 发票写链 500

结论：已修复。

根因位于 `frontend/src/mock/srm/fulfillment-settlement-data.js`：

- `Array.prototype.map(enrichInvoice)`、`map(enrichReconciliation)`、`map(enrichFulfillmentResult)` 将数组下标作为第二参数传入。
- 第二参数在当前实现中被当作 `withChildren` 使用，导致部分数据被错误地展开子对象。
- `enrichInvoice(invoice, true)` 再调用 `enrichReconciliation(reconciliation, true)`，而 reconciliation 的 invoices 又继续调用 `enrichInvoice`，形成递归展开并触发 `Maximum call stack size exceeded`。

修复方式：

- 将相关 `map(fn)` 改为显式单参回调：`map((item) => fn(item))`。
- 发票详情中的 reconciliation 关联只展开基础对象：`enrichReconciliation(reconciliation, false)`。

验证结果：

- `node --check frontend/src/mock/srm/fulfillment-settlement-data.js` 通过。
- Preview API 发票链路 `create -> detail -> update -> void` 通过。
- 重启 Preview API 后，临时测试发票不再保留在 mock-memory 中。
- MySQL 业务表计数未因 Preview 验证发生变化。

### 3.2 Real Backend 写接口范围

结论：Real Backend 存在 SRM 主要写接口实现，但本轮不执行正式库写入验证。

原因：

- 当前 5.8.2 目标是封版前风险收口，不是生成正式业务数据。
- 对供应商、询价、报价、采购订单、送货、履约、对账、发票等写接口做真实调用会污染 ALPHA/BETA 演示数据。
- 写接口范围已通过 Controller 扫描形成独立报告，详见 `SRM Real Backend 写接口范围确认报告.md`。

### 3.3 截图自动化失败

结论：非阻断。

处理方式：

- 不把浏览器自动化截图失败定义为业务功能失败。
- 使用页面 HTTP 可达性、接口健康、API 列表读取、Preview 写链、编码扫描、人工浏览器预览作为替代验收。
- 详见 `SRM 截图自动化失败与替代验收说明.md`。

### 3.4 历史未提交文件

结论：不混入本轮提交。

当前工作区存在一批历史配置、部署、编码修复和文档类改动。本轮只提交 5.8.2 明确范围内的 Preview 发票写链修复与本轮报告。历史文件归类见 `SRM 历史未提交文件归类报告.md`。

## 4. 本轮修改文件

| 文件 | 类型 | 说明 |
| --- | --- | --- |
| `frontend/src/mock/srm/fulfillment-settlement-data.js` | 代码修复 | 修复 Preview 发票写链递归导致的 500 |
| `docs/srm/SRM 5.8.2 封版前 P2 收口报告.md` | 文档 | 本报告 |
| `docs/srm/SRM Preview 发票写链修复或降级说明.md` | 文档 | Preview 发票写链修复说明 |
| `docs/srm/SRM Real Backend 写接口范围确认报告.md` | 文档 | Real Backend 写接口范围确认 |
| `docs/srm/SRM 截图自动化失败与替代验收说明.md` | 文档 | 截图失败替代验收 |
| `docs/srm/SRM 历史未提交文件归类报告.md` | 文档 | 历史未提交文件归类 |
| `docs/srm/SRM 是否进入 5.9 最终判断报告.md` | 文档 | 是否进入 5.9 判断 |

## 5. 封版前风险判断

| 风险项 | 级别 | 当前结论 |
| --- | --- | --- |
| Preview 发票写链 500 | P2 | 已修复 |
| Real Backend 写接口未逐项实写 | P2 | 范围已确认，建议 5.9 使用测试租户补充 |
| 截图自动化超时 | P3 | 非阻断，有替代验收 |
| 历史未提交配置改动 | P2 | 已归类，不混入本轮提交 |
| 敏感信息泄露 | P1 | 本轮提交范围需通过扫描后提交 |

## 6. 结论

SRM 5.8.2 封版前 P2 收口条件满足：

- Preview 发票写链已恢复。
- Real Backend 写接口范围已完成静态确认。
- 正式 MySQL 数据未被本轮 Preview 写链验证污染。
- 截图自动化失败已降级并给出替代验收依据。
- 历史未提交文件不会混入 5.8.2 提交。

可以进入 5.9 最终封版任务，但 5.9 仍需针对 Real Backend 写接口使用独立测试租户或可回滚事务做补充验证。
