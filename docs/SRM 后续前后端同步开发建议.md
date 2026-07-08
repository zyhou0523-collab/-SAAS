# SRM 后续前后端同步开发建议

检查日期：2026-07-08

## 结论

可以继续进入阶段 5.7，但 5.7 的第一目标应是 Real Backend 补齐和前后端同步切换，不建议直接扩展新的业务功能。

本轮已经证明：

- MySQL dev 库可初始化。
- Spring Boot 后端可在 8081 启动。
- SRM dashboard 可从真实 MySQL 查询。
- Preview Mode 仍可用。

同时也暴露了：

- SRM 业务列表 mapper/schema 未完整跑通。
- 前端 SRM 页面仍主要使用 mock 数据。
- 平台基础接口仍有内存 demo store 成分。

## 5.7 优先级

P0：

- 补齐缺失的 MyBatis mapper XML 或注解 SQL。
- 统一 `mdm_supplier` 等 MDM 表结构与 SRM mapper 的字段口径。
- 为全局异常处理增加后端日志，至少打印 traceId 与异常堆栈。
- 验证 SRM 列表接口全部从 MySQL 返回成功。

P1：

- 将 SRM dashboard 页面切到 `frontend/src/api/srm/dashboard.js`。
- 将供应商、询价、报价、采购订单、送货通知、履约结算页面逐个切到 API 封装。
- 保留 Preview fallback，不移除 mock 数据。
- 增加 Real Backend 本地 env 覆盖说明。

P2：

- Docker Compose 联调。
- Redis 开启后的缓存、会话或消息能力验证。
- 生产账号权限拆分和最小授权。

## 建议开发顺序

1. `mdm_supplier.del_flag` 与 SRM mapper 对齐。
2. 补齐询价、报价、采购订单、送货通知、履约、对账、发票 mapper 绑定。
3. 先验证 GET 列表和详情。
4. 再验证 POST/PUT 状态流。
5. 前端页面逐个从 mock 切 API。
6. 最后做权限、租户隔离、异常日志和审计日志闭环。

## 必须保留 Preview Mode

Preview Mode 仍承担：

- 产品演示
- 页面结构验收
- 菜单折叠、列表详情分离、UI 回归
- 租户和角色场景演示
- Real Backend 接口未完成时的验收兜底

5.7 中任何真实后端接入都不应破坏 `http://127.0.0.1:5188` 和 `http://127.0.0.1:8080` 的现有预览链路。

## 可以开始 5.7 吗

可以，但建议把 5.7 命名为“Real Backend mapper/schema 对齐与 SRM 页面 API 切换”，而不是新增业务阶段。
