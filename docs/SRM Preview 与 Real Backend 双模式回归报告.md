# SRM Preview 与 Real Backend 双模式回归报告

## Real Backend Mode

- 入口: `http://127.0.0.1:5188/?srmApiMode=real&v=5613c#/srm/inquiries/list`
- API: `http://127.0.0.1:8081/api/srm`
- 健康检查: UP
- 数据库: MySQL `supply_chain_saas_dev`
- 验证结果: ALPHA 租户询价单列表显示 2 条 MySQL 数据，分页 `共 2 条`。

## Preview Mode

- 入口: `http://127.0.0.1:5188/?srmApiMode=preview&v=5613c#/srm/inquiries/list`
- API: `http://127.0.0.1:8080/api/srm`
- 健康检查: UP
- 数据库: mock-memory
- 验证结果: 询价单列表显示 5 条 mock 数据，分页 `共 5 条`。

## 切换方式

- URL 参数 `srmApiMode=real` 强制使用 Real Backend。
- URL 参数 `srmApiMode=preview` 强制使用 Preview API。
- 两种模式可并存，Preview Mode 未被删除。

## 结论

双模式回归通过。
