# SRM 5.9.1 Real Backend 写接口修复报告

## 问题现象

SRM V1.0 封版门禁验证中，Real Backend 读接口可用，但 7 个核心写接口返回 500：

- POST `/api/srm/inquiries`
- POST `/api/srm/quotations`
- POST `/api/srm/purchase-orders`
- POST `/api/srm/delivery-notices`
- POST `/api/srm/fulfillment-results`
- POST `/api/srm/reconciliations`
- POST `/api/srm/invoices`

## 根因判断

Controller、Service、Mapper Java 已暴露写方法，但 Mapper XML 缺少对应的 `insert` / `update` statement，导致 MyBatis 写 statement 不完整。

补齐过程中还发现 `srm_inquiry_supplier` 存在唯一键 `tenant_id + inquiry_id + supplier_id + del_flag`。供应商范围更新采用软删后再次插入时，可能因为历史软删行导致唯一键冲突。已将当前询价供应商范围替换逻辑调整为先物理清空当前询价关系行，再插入最新范围。该处理仅作用于询价供应商关系表，不删除询价主单、报价、采购订单等业务主数据。

## 修复范围

本次只修复 SRM Real Backend 写 statement 与必要事务一致性，不新增 SRM 业务范围，不迁移 WMS/MES/OA，不删除 Preview Mode。

## 修复结果

使用 `TEST_5_9_1` 前缀完成真实 MySQL 写入验证，写后读、编辑、状态变更均通过。

- Maven 构建：通过，命令 `mvn -pl platform-bootstrap -am install -DskipTests`
- Real Backend：`http://127.0.0.1:8081/api/platform/health` 返回 `UP`
- Preview API：`http://127.0.0.1:18080/api/platform/health` 返回 `UP`
- WEB：`http://127.0.0.1:5188` 返回 HTTP 200

## 注意事项

内置浏览器自动化访问前端路由时出现 `goto` 超时并重置浏览器控制连接。已通过 WEB HTTP 200、Real Backend API、Preview API 验证运行态。建议人工打开当前浏览器页面进行截图级最终确认。
