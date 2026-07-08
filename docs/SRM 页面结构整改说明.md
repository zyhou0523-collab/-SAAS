# SRM 页面结构整改说明

## 整改范围

本轮针对 SRM 5.1 到 5.6 已完成页面进行结构整改，不新增 5.7 业务功能，不改变 SRM 现有 mock 数据和状态流。

## 已完成整改

- SRM 菜单改为三级结构。
- 新增 SRM 列表页规范路径，例如 `/srm/suppliers/list`、`/srm/inquiries/list`、`/srm/reconciliations/list`。
- 新增隐藏功能页路由，例如 `/srm/suppliers/create`、`/srm/suppliers/detail/:id`、`/srm/inquiries/edit/:id`、`/srm/reconciliations/confirm/:id`。
- 旧路径保留别名，例如 `/srm/purchase/orders` 仍可映射到采购订单列表。
- 侧边栏支持动态详情页高亮到所属列表菜单。
- 阶段 5.6.6 已移除列表页底部独立页面入口，新增、详情、编辑、审核、确认等页面通过列表按钮和隐藏路由进入。

## 暂不变更项

- 不重写 SRM 5.1 到 5.6 的业务 mock 数据。
- 不改变供应商、询报价、采购订单、送货通知、履约对账、发票登记的状态流。
- 不开发 SRM 5.7。
- 不把 WMS、MES、OA 业务逻辑放入 SRM。

## 后续整改建议

下一步应逐个页面将当前列表内嵌详情内容迁移到独立详情页，并把复杂表单从列表页拆出。建议优先顺序为：询价单、采购订单、送货通知、对账单、发票登记、供应商准入。
