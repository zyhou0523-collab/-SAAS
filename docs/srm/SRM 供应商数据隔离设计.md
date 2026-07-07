# SRM 供应商数据隔离设计

## 隔离层次

1. 租户隔离：所有 SRM 供应商表必须包含 `tenant_id`。
2. 供应商隔离：供应商用户必须通过 `srm_supplier_user` 映射到允许访问的 `supplier_id`。
3. 权限隔离：采购员、采购经理、租户管理员、供应商用户按角色控制菜单和按钮。

## 查询规则

内部用户：

```sql
where tenant_id = 当前租户
```

供应商用户：

```sql
where tenant_id = 当前租户
  and supplier_id in (
    select supplier_id
    from srm_supplier_user
    where tenant_id = 当前租户
      and user_id = 当前用户
      and status = 'ENABLED'
      and del_flag = '0'
  )
```

## 防泄露要求

- 前端传入的 `tenant_id` 和 `supplier_id` 只能作为查询条件候选，后端必须以 token 上下文为准。
- 供应商详情、资质、联系人、订单、送货、对账等所有后续 SRM 业务接口都必须复用同一隔离策略。
- 平台超级管理员可跨租户查询，但业务操作仍需记录审计日志。

## Preview Mode

Preview Mode 在 `frontend/src/mock/srm/supplier-data.js` 中实现同样的隔离逻辑，用于演示，不作为生产安全边界。
