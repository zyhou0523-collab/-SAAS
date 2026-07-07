# SRM 询报价权限与数据隔离说明

## 角色权限

| 角色 | 权限 |
| --- | --- |
| 租户管理员 | 查看本租户询价、报价、价格对比，维护配置 |
| 采购员 | 创建、编辑、发布、关闭询价单，查看报价，执行价格对比 |
| 采购经理 | 审核和推荐供应商价格，查看本租户数据 |
| 供应商用户 | 查看发给自己的询价单，提交和查看自己的报价 |

## 隔离规则

租户隔离：
```sql
where tenant_id = 当前租户
```

供应商用户隔离：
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

询价可见性：
```sql
exists (
  select 1
  from srm_inquiry_supplier
  where tenant_id = 当前租户
    and inquiry_id = 当前询价单
    and supplier_id in (当前用户绑定供应商)
)
```

## 后端骨架

`SrmInquiryServiceImpl` 和 `SrmQuotationServiceImpl` 已预留供应商范围校验方法。正式接入时需由平台统一认证上下文注入 `supplierScoped`，不能由前端决定。
