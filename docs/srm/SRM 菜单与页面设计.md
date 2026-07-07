# SRM 菜单与页面设计

制定日期：2026-07-07

## 一级菜单

一级菜单为：

```text
供应商协同 SRM
```

菜单模块编码建议：

```text
SRM
```

一级路由建议：

```text
/srm
```

## 菜单树

| 一级 | 二级 | 三级页面 | 路由建议 | 权限标识建议 |
| --- | --- | --- | --- | --- |
| 供应商协同 SRM | SRM 工作台 | SRM 工作台 | `/srm/workbench` | `srm:workbench:view` |
| 供应商协同 SRM | 供应商管理 | 供应商档案 | `/srm/supplier/profile` | `srm:supplier:list` |
| 供应商协同 SRM | 供应商管理 | 供应商准入 | `/srm/supplier/admission` | `srm:admission:list` |
| 供应商协同 SRM | 供应商管理 | 供应商资质 | `/srm/supplier/qualification` | `srm:qualification:list` |
| 供应商协同 SRM | 供应商管理 | 供应商用户绑定 | `/srm/supplier/user` | `srm:supplier-user:list` |
| 供应商协同 SRM | 寻源询价 | 询价单管理 | `/srm/sourcing/inquiry` | `srm:inquiry:list` |
| 供应商协同 SRM | 寻源询价 | 报价单管理 | `/srm/sourcing/quotation` | `srm:quotation:list` |
| 供应商协同 SRM | 寻源询价 | 价格对比 | `/srm/sourcing/price-compare` | `srm:price-compare:list` |
| 供应商协同 SRM | 采购协同 | 采购订单 | `/srm/purchase/order` | `srm:po:list` |
| 供应商协同 SRM | 采购协同 | 订单确认 | `/srm/purchase/confirm` | `srm:po-confirm:list` |
| 供应商协同 SRM | 采购协同 | 订单变更记录 | `/srm/purchase/change-record` | `srm:po-change:list` |
| 供应商协同 SRM | 送货协同 | 供应商送货单 | `/srm/delivery/notice` | `srm:delivery:list` |
| 供应商协同 SRM | 送货协同 | WMS 同步记录 | `/srm/delivery/wms-sync` | `srm:wms-sync:list` |
| 供应商协同 SRM | 收货协同 | 收货结果 | `/srm/receipt/result` | `srm:receipt:list` |
| 供应商协同 SRM | 收货协同 | 收货异常 | `/srm/receipt/exception` | `srm:receipt-exception:list` |
| 供应商协同 SRM | 对账开票 | 对账单 | `/srm/settlement/reconciliation` | `srm:reconciliation:list` |
| 供应商协同 SRM | 对账开票 | 发票登记 | `/srm/settlement/invoice` | `srm:invoice:list` |
| 供应商协同 SRM | 供应商门户 | 待确认订单 | `/srm/portal/pending-orders` | `srm:portal:orders` |
| 供应商协同 SRM | 供应商门户 | 待报价询价 | `/srm/portal/pending-inquiries` | `srm:portal:inquiries` |
| 供应商协同 SRM | 供应商门户 | 我的报价 | `/srm/portal/my-quotations` | `srm:portal:quotations` |
| 供应商协同 SRM | 供应商门户 | 我的送货单 | `/srm/portal/my-deliveries` | `srm:portal:deliveries` |
| 供应商协同 SRM | 供应商门户 | 我的收货结果 | `/srm/portal/my-receipts` | `srm:portal:receipts` |
| 供应商协同 SRM | 供应商门户 | 我的对账单 | `/srm/portal/my-reconciliations` | `srm:portal:reconciliations` |
| 供应商协同 SRM | SRM 设置 | SRM 字典 | `/srm/settings/dict` | `srm:settings:dict` |
| 供应商协同 SRM | SRM 设置 | SRM 编码规则 | `/srm/settings/code-rule` | `srm:settings:code-rule` |
| 供应商协同 SRM | SRM 设置 | 供应商门户配置 | `/srm/settings/portal` | `srm:settings:portal` |

## 页面设计要点

### SRM 工作台

展示内容：

- 待确认采购订单数。
- 待报价询价数。
- 待送货订单行数。
- WMS 同步失败数。
- 收货异常数。
- 待对账金额。
- 供应商准入待审批数。

操作入口：

- 查看待办。
- 跳转到对应列表。
- 按角色展示不同卡片。

### 供应商档案

数据来源以 MDM 供应商为主，SRM 只展示和维护协同扩展字段。

页面元素：

- 查询条件：供应商编码、供应商名称、供应商等级、合作状态、准入状态。
- 列表字段：供应商编码、供应商名称、联系人、电话、等级、准入状态、合作状态、最近交易时间。
- 按钮：查看、新增扩展档案、编辑扩展档案、启用、停用、导入、导出。

### 供应商准入

页面元素：

- 查询条件：准入单号、供应商、状态、申请日期。
- 列表字段：准入单号、供应商、申请人、状态、审批结果、创建时间。
- 按钮：新增、提交、审核、退回、作废、查看。

### 供应商资质

页面元素：

- 查询条件：供应商、资质类型、有效期、状态。
- 列表字段：资质名称、证书编号、有效期、预警天数、附件、状态。
- 按钮：新增、编辑、上传附件、启用、停用、到期预警。

### 询价单管理

页面元素：

- 查询条件：询价单号、物料、供应商、状态、截止日期。
- 列表字段：询价单号、标题、采购员、报价截止时间、邀请供应商数、状态。
- 按钮：新增、编辑、发布、关闭、复制、查看报价、价格对比。

### 报价单管理

页面元素：

- 查询条件：报价单号、询价单号、供应商、状态。
- 列表字段：报价单号、询价单号、供应商、总金额、币种、状态、报价时间。
- 按钮：查看、审批、退回、转价格对比。

### 价格对比

页面元素：

- 询价单维度展示供应商报价横向对比。
- 支持按价格、交期、税率、付款条件、历史价格排序。
- 按钮：生成比价记录、推荐供应商、导出比价表。

### 采购订单

页面元素：

- 查询条件：采购订单号、供应商、物料、订单状态、确认状态。
- 列表字段：订单号、供应商、金额、交期、状态、确认状态、来源系统。
- 按钮：同步订单、发布给供应商、变更、关闭、查看确认。

### 订单确认

页面元素：

- 供应商维度查看待确认订单。
- 采购侧查看确认结果和差异。
- 按钮：确认、部分确认、拒绝、协商交期、查看差异。

### 供应商送货单

页面元素：

- 查询条件：送货单号、采购订单号、供应商、WMS 同步状态、送货日期。
- 列表字段：送货单号、供应商、车牌、预计到货时间、状态、WMS 同步状态。
- 按钮：新增、编辑、提交、取消、同步 WMS、打印。

### 收货结果

页面元素：

- 查询条件：送货单号、收货单号、供应商、物料、收货状态。
- 列表字段：送货单号、物料、送货数量、实收数量、拒收数量、异常原因。
- 按钮：查看、确认差异、生成对账依据。

### 对账单和发票登记

页面元素：

- 对账单：按供应商、收货结果、期间生成。
- 发票登记：记录发票号、金额、税率、附件和校验状态。
- 按钮：生成、提交、供应商确认、财务确认、导出、上传附件。

## 供应商门户页面

供应商门户只展示当前登录供应商用户绑定的 `supplier_id` 数据。

门户页面不允许展示其他供应商数据，不允许通过 URL 参数切换供应商。

## Preview Mode 要求

每个页面至少提供：

- 3 到 5 条演示数据。
- 租户 A 与租户 B 数据隔离。
- 供应商用户只能看到自己 supplier_id 的数据。
- 列表、查询条件、状态标签、按钮占位可展示。

## Real Backend Mode 要求

菜单和按钮权限必须写入平台菜单配置，真实接口必须按相同权限点校验。租户未授权 SRM 模块时，一级菜单隐藏，`/api/srm/**` 接口返回无模块权限错误。
