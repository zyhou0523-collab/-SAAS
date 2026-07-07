# SRM 供应商准入功能说明

## 状态流

| 状态 | 含义 | 允许动作 |
| --- | --- | --- |
| DRAFT | 草稿 | 采购员提交 |
| PENDING_REVIEW | 待审核 | 采购经理审核通过或驳回 |
| ADMITTED | 已准入 | 参与 SRM 业务协同 |
| REJECTED | 已驳回 | 补充资料后重新提交 |
| SUSPENDED | 暂停合作 | 租户管理员或采购经理恢复/停用 |
| BLACKLIST | 黑名单 | 禁止业务协同 |

## 角色职责

- 采购员：维护供应商扩展信息，提交准入申请。
- 采购经理：审核准入申请，决定通过或驳回。
- 租户管理员：可处理异常供应商，维护绑定关系。
- 供应商用户：只能查看自己绑定供应商的准入状态。

## 审计记录

准入动作写入 `srm_supplier_admission_record`，记录 `from_status`、`to_status`、`action_type`、`operator`、`action_time` 和 `remark`。

## Preview Mode 演示

供应商准入页面中的“提交 / 通过 / 驳回”按钮会直接修改 mock-memory 中的 `admissionStatus`，用于产品评审和流程确认。
