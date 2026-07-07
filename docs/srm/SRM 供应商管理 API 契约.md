# SRM 供应商管理 API 契约

接口基础路径：`/api/srm/suppliers`

| 能力 | 方法 | 路径 | 说明 | 租户隔离 | supplier_id 隔离 |
| --- | --- | --- | --- | --- | --- |
| 列表 | GET | `/api/srm/suppliers` | 查询供应商扩展档案 | 必须 | 供应商用户必须 |
| 详情 | GET | `/api/srm/suppliers/{id}` | 查看供应商详情 | 必须 | 供应商用户必须 |
| 新增扩展 | POST | `/api/srm/suppliers` | 为 MDM 供应商创建 SRM 扩展信息 | 必须 | 否 |
| 编辑扩展 | PUT | `/api/srm/suppliers/{id}` | 编辑分类、品类、账期、风险等 | 必须 | 否 |
| 提交准入 | POST | `/api/srm/suppliers/{id}/submit-admission` | 草稿提交审核 | 必须 | 供应商用户仅自身 |
| 审核通过 | POST | `/api/srm/suppliers/{id}/approve` | 采购经理审核通过 | 必须 | 否 |
| 审核驳回 | POST | `/api/srm/suppliers/{id}/reject` | 采购经理驳回 | 必须 | 否 |
| 启用 | POST | `/api/srm/suppliers/{id}/enable` | 恢复合作 | 必须 | 否 |
| 停用 | POST | `/api/srm/suppliers/{id}/disable` | 暂停合作 | 必须 | 否 |
| 资质列表 | GET | `/api/srm/suppliers/{id}/qualifications` | 查看资质 | 必须 | 供应商用户必须 |
| 新增资质 | POST | `/api/srm/suppliers/{id}/qualifications` | 上传资质附件记录 | 必须 | 供应商用户仅自身 |
| 联系人列表 | GET | `/api/srm/suppliers/{id}/contacts` | 查看联系人 | 必须 | 供应商用户必须 |
| 新增联系人 | POST | `/api/srm/suppliers/{id}/contacts` | 新增联系人 | 必须 | 供应商用户仅自身 |
| 绑定用户列表 | GET | `/api/srm/suppliers/{id}/users` | 查看绑定账号 | 必须 | 租户管理员 |
| 绑定用户 | POST | `/api/srm/suppliers/{id}/bind-user` | 绑定供应商用户 | 必须 | 租户管理员 |

## 请求头

Preview Mode 支持 `X-Tenant-Id`、`X-Username` 模拟上下文。Real Backend Mode 必须从认证 token 和后端租户上下文解析，不允许信任前端传入的租户。
