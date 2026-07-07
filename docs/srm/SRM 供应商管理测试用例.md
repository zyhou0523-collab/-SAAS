# SRM 供应商管理测试用例

## Preview Mode 用例

| 编号 | 用例 | 账号 | 期望 |
| --- | --- | --- | --- |
| SRM-SUP-001 | 查看供应商档案列表 | `alpha_buyer` | 只能看到 `T10001` 供应商 |
| SRM-SUP-002 | 查看供应商档案列表 | `beta_buyer` | 只能看到 `T10002` 供应商 |
| SRM-SUP-003 | 供应商用户查看档案 | `alpha_supplier` | 只能看到绑定的 `111001` |
| SRM-SUP-004 | 供应商详情 | `alpha_buyer` | 显示 MDM 编码、名称和 SRM 扩展字段 |
| SRM-SUP-005 | 提交准入 | `alpha_buyer` | 状态变为 `PENDING_REVIEW` |
| SRM-SUP-006 | 审核通过 | `alpha_manager` | 状态变为 `ADMITTED`，合作状态变为 `ACTIVE` |
| SRM-SUP-007 | 审核驳回 | `alpha_manager` | 状态变为 `REJECTED` |
| SRM-SUP-008 | 上传资质附件 | `alpha_buyer` | 新增一条 `PENDING_REVIEW` 资质 |
| SRM-SUP-009 | 新增联系人 | `alpha_buyer` | 联系人列表增加一条记录 |
| SRM-SUP-010 | 绑定供应商用户 | `alpha_admin` | 绑定列表保持唯一或增加可绑定供应商用户 |
| SRM-SUP-011 | SRM 工作台回归 | `alpha_buyer` | 工作台仍可打开 |
| SRM-SUP-012 | MDM 回归 | `alpha_buyer` | 主数据页面仍可打开 |

## Real Backend Mode 待验证

- JDK/Maven 环境下编译 `backend/module-srm`。
- MySQL 执行 `001_srm_schema.sql` 和 `004_srm_supplier_demo_data.sql`。
- MyBatis 查询是否正确映射 record DTO/VO。
- 后端 tenant_id 拦截器是否自动追加租户条件。
- 供应商用户 supplier_id 隔离是否不可绕过。
