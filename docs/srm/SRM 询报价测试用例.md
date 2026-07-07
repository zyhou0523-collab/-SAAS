# SRM 询报价测试用例

## Preview Mode

| 编号 | 用例 | 预期 |
| --- | --- | --- |
| SRM-SQ-001 | 采购员打开询价单管理 | 列表显示本租户 5 张询价单 |
| SRM-SQ-002 | 点击新建询价单 | 新增草稿询价单，包含 2 行 MDM 物料和 3 个供应商 |
| SRM-SQ-003 | 点击发布询价单 | 状态变为报价中，供应商状态变为待报价 |
| SRM-SQ-004 | 供应商用户打开询价单 | 仅看到发给自己绑定供应商的询价 |
| SRM-SQ-005 | 供应商用户打开报价单 | 仅看到自己供应商的报价 |
| SRM-SQ-006 | 供应商提交报价 | 报价状态变为已提交 |
| SRM-SQ-007 | 采购员打开价格对比 | 显示多供应商横向报价矩阵 |
| SRM-SQ-008 | 采购员推荐供应商 | 写入推荐结果，询价单进入已核价 |
| SRM-SQ-009 | Alpha 用户访问 Beta 数据 | 不可见 |
| SRM-SQ-010 | 供应商访问价格对比 | 拒绝访问或页面不可见 |

## Real Backend Mode

待 JDK、Maven、MySQL 环境具备后验证：
- Spring Boot 编译。
- MyBatis mapper 绑定。
- MySQL schema/migration 执行。
- token 中 tenant_id 与 supplier_id 强隔离。
- 操作日志和接口日志落库。
