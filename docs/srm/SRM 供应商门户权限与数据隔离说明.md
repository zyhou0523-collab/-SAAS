# SRM 供应商门户权限与数据隔离说明

## 权限模型

供应商门户入口面向：

- `SUPPLIER`
- `TENANT_ADMIN` 用于租户管理员检查门户配置和演示数据

真实供应商数据访问必须以 `srm_supplier_user` 为准。

## 隔离规则

核心规则：

```text
tenant_id + current_user -> srm_supplier_user -> supplier_id scope
```

后端禁止信任前端传入的 `supplier_id`。供应商门户的询价、报价、订单、送货、履约、对账、发票查询均由后端按绑定供应商范围过滤。

## 账号示例

- `alpha_supplier`：绑定 `T10001 / 111001`
- `alpha_supplier_qc`：绑定 `T10001 / 111001`
- `beta_supplier`：绑定 `T10002 / 121001`
- `beta_supplier_qc`：绑定 `T10002 / 121001`、`T10002 / 121002`

统一演示密码：`admin123`。

## 验证重点

- `alpha_supplier` 不应看到 `T10002` 数据。
- `alpha_supplier` 不应看到未绑定供应商数据。
- `beta_supplier_qc` 应能看到两个已绑定供应商的数据。
- URL 或请求参数手工拼接 `supplierId` 不应扩大数据范围。
