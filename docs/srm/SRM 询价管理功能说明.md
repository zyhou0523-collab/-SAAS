# SRM 询价管理功能说明

## 功能范围

本阶段实现 Preview Mode 下的询价单列表、新建询价单、询价单详情和发布/关闭/取消演示流程。

询价单支持：
- 一单多行物料。
- 选择多个参与报价供应商。
- 明细引用 MDM 物料、单位、工厂、仓库。
- 供应商范围引用 SRM 供应商扩展与准入结果。
- 询价单核价后为后续采购订单预留价格来源。

## 页面入口

- 菜单：供应商协同 SRM / 询价单管理
- 路由：`/srm/sourcing/inquiries`
- Preview API：`/api/srm/inquiries/**`

## 状态

- `DRAFT`：草稿
- `PUBLISHED`：已发布
- `QUOTING`：报价中
- `DEADLINE`：已截止
- `PRICED`：已核价
- `CLOSED`：已关闭
- `CANCELLED`：已取消

## 当前实现

Preview Mode 中，`frontend/src/mock/srm/sourcing-data.js` 提供 Alpha/Beta 两个租户各 5 张询价单，每张询价单 2 行物料、3 个参与供应商。页面操作会直接更新 mock-memory 状态。

Real Backend Mode 中，已生成 `SrmInquiryController`、`SrmInquiryService`、`SrmInquiryMapper` 等骨架，正式环境需补全 MyBatis SQL 或 XML 映射。
