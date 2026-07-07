# SRM 菜单权限配置说明

更新日期：2026-07-07

## 菜单结构

已在平台菜单中加入：

```text
供应商协同 SRM
```

子菜单：

1. SRM 工作台
2. 供应商档案
3. 供应商准入
4. 供应商资质
5. 供应商用户绑定
6. 询价单管理
7. 报价单管理
8. 价格对比
9. 采购订单
10. 订单确认
11. 订单变更记录
12. 供应商送货单
13. WMS 同步记录
14. 收货结果
15. 收货异常
16. 对账单
17. 发票登记
18. 供应商门户
19. SRM 设置

## 模块授权

菜单使用：

```text
moduleCode = SRM
```

现有 Preview Mode 菜单过滤逻辑：

- 租户已授权 SRM，则允许显示 SRM 菜单。
- 租户未授权 SRM，则隐藏 SRM 菜单。
- 平台超级管理员可看到模块授权配置。

当前 mock 数据中 Alpha 和 Beta 两个租户均启用了 SRM，因此两租户用户均可看到 SRM 菜单。若将 `tenantModuleGrants` 中对应租户的 `SRM.enabled` 改为 `false`，该租户 SRM 菜单会被隐藏。

## 角色权限

菜单按子菜单配置 `requiredRoles`：

| 角色 | 可见范围 |
| --- | --- |
| 租户管理员 | 全部 SRM 菜单 |
| 采购员 | 工作台、供应商、询价报价、采购订单、送货、收货、对账相关菜单 |
| 仓管员 | 工作台、采购订单只读、送货、WMS 同步、收货相关菜单 |
| 供应商用户 | 工作台、供应商档案只读、询价报价、订单确认、送货、收货、对账、发票、供应商门户 |

当前权限点统一使用：

```text
srm:view
```

后续正式按钮权限可细分：

```text
srm:inquiry:create
srm:inquiry:publish
srm:quotation:submit
srm:po:publish
srm:po:confirm
srm:delivery:create
srm:delivery:sync-wms
srm:reconciliation:confirm
srm:invoice:review
```

## Real Backend 要求

真实后端必须同时校验：

- 租户 SRM 模块授权。
- 用户角色权限。
- 菜单和按钮权限。
- `tenant_id` 数据权限。
- 供应商用户 `supplier_id` 绑定范围。

Preview Mode 的前端过滤只用于演示，不作为生产安全边界。
