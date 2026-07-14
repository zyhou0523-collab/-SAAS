# SRM 写操作沙箱回归报告

回归日期：2026-07-14

## 执行策略

采用策略 C：独立 Preview API mock-memory 沙箱。

- 沙箱端口：`http://127.0.0.1:18080`
- 数据源：mock-memory
- 测试前缀：`TEST_5_8_1`
- 清理方式：对可取消/关闭/作废的对象执行状态清理，并重启 `18080` Preview API 进程清空内存数据。
- MySQL：未执行写入。

## 回归结果

| 写操作 | 结果 | 清理 |
| --- | --- | --- |
| 新建测试询价单 | PASS | 已取消 |
| 编辑测试询价单 | PASS | 随询价取消 |
| 查询测试询价单 | PASS | 随询价取消 |
| 发布测试询价单 | PASS | 已取消 |
| 新建测试采购订单 | PASS | 已取消 |
| 编辑测试采购订单 | PASS | 随订单取消 |
| 发布测试采购订单 | PASS | 已取消 |
| 新建测试送货通知 | PASS | 已取消 |
| 提交测试送货通知 | PASS | 已取消 |
| 新建履约结果 | PASS | 通过重启 mock-memory 清理 |
| 新建对账单 | PASS | 已关闭，并通过重启 mock-memory 清理 |
| 新建发票登记 | FAIL | Preview mock-memory 返回 500 |

## 发票登记缺陷

`POST /api/srm/invoices` 在本轮沙箱中返回 500。随后同一 `18080` 进程内 `/api/srm/reconciliations` 和 `/api/srm/invoices` 列表也返回 500，说明 Preview mock-memory 写链存在数据一致性缺陷。

处理结果：

- 已停止并重启 `18080` Preview API。
- 重启后 `/api/srm/reconciliations` 恢复可访问。
- 重启后 `/api/srm/price-compare?pageNum=1&pageSize=5` 仍返回 total=4。
- 该缺陷未写入 MySQL，不影响 Real Backend 读接口。

## MySQL 污染检查

重启沙箱后复查 MySQL 主链路表数量：

| 表 | 数量 |
| --- | ---: |
| `srm_inquiry` | 4 |
| `srm_purchase_order` | 5 |
| `srm_delivery_notice` | 5 |
| `srm_fulfillment_result` | 6 |
| `srm_reconciliation` | 6 |
| `srm_invoice` | 5 |

结论：未污染 ALPHA/BETA 正式 demo 数据。

## Real Backend 写接口覆盖说明

当前 Spring Boot 后端代码未暴露 SRM 业务 `POST/PUT/DELETE` 控制器映射，SRM 写操作未在 Real Backend Mode 下执行。本轮仅验证 Preview mock-memory 写链。

## 风险等级

- Preview 发票写链 500：P2。
- Real Backend SRM 写接口未实现：P2，建议 5.9 明确是否纳入 V1.0 封版范围。
