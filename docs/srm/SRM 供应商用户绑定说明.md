# SRM 供应商用户绑定说明

## 绑定关系

`srm_supplier_user` 支持一个供应商绑定多个平台用户，也支持一个供应商用户绑定多个供应商。

## 典型样例

- `T10001 / 111001` 绑定 `alpha_supplier` 和 `alpha_supplier_qc`。
- `T10002 / 121001` 绑定 `beta_supplier` 和 `beta_supplier_qc`。
- `beta_supplier_qc` 同时绑定 `121001` 和 `121002`，用于演示同一供应商用户访问多个供应商数据。

## 隔离规则

供应商用户登录后，后端必须先按当前 `tenant_id + user_id` 查询 `srm_supplier_user`，得到允许访问的 `supplier_id` 集合。后续 SRM 业务查询必须追加：

```sql
tenant_id = 当前租户
and supplier_id in (当前用户绑定供应商集合)
```

前端菜单过滤只用于体验优化，不能作为安全边界。
