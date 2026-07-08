# SRM 菜单展开收起问题修复说明

## 问题

历史版本会把已展开菜单长期保存在 `localStorage`，并把当前路由父级链路强制加入展开集合，导致 SRM 菜单容易出现“默认全部展开”以及当前父级无法折叠的问题。

## 修复

- 新增折叠状态：`supply-chain-saas-platform.menu-collapsed`。
- 保留展开状态：`supply-chain-saas-platform.menu-expanded`。
- 当前路由父级默认展开，但用户点击当前父级后会进入 collapsed 集合，允许收起。
- 展开新同级菜单时清理同级已展开/已折叠项，形成唯一展开效果。
- 菜单按钮增加 `data-menu-open`，点击时基于当前 DOM 展开状态执行切换。

## 验证

在 `#/srm/order-change-records/list` 页面验证：

- 默认仅展开 `供应商协同 SRM` 与当前父级 `采购协同`。
- 不再同时展开 `SRM 工作台`、`寻源询价`、`履约对账` 等非当前链路。
- 点击 `采购协同` 后可折叠，叶子菜单隐藏。
