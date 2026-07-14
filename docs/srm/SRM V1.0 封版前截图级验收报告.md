# SRM V1.0 封版前截图级验收报告

验收日期：2026-07-14

## 结论

截图级自动化未完成。Codex 内置浏览器可以连接，但单页截图 `dashboard` 仍在 15 秒内超时并重置连接，未能稳定生成截图文件。

本轮已按 5.8.1 要求执行替代验收：WEB 可达性、18 个目标路由 HTTP 200、关键 JS/CSS 资源 200、UTF-8 检查、Real Backend API 抽检、Preview API 修复回归、乱码关键字扫描。

## 页面替代验收清单

| 页面 | URL | 账号 | 加载 | 白屏 | UTF-8 | 截图 |
| --- | --- | --- | --- | --- | --- | --- |
| 登录页 | `/#/login` | 无 | PASS | 否 | PASS | 未生成 |
| 平台首页 | `/?srmApiMode=real&v=581#/dashboard` | superadmin | PASS | 否 | PASS | 未生成 |
| SRM 工作台 | `/?srmApiMode=real&v=581#/srm/dashboard` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 供应商档案列表 | `/?srmApiMode=real&v=581#/srm/suppliers/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 询价单列表 | `/?srmApiMode=real&v=581#/srm/inquiries/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 报价单列表 | `/?srmApiMode=real&v=581#/srm/quotations/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 价格对比列表 | `/?srmApiMode=real&v=581#/srm/price-compare/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 采购订单列表 | `/?srmApiMode=real&v=581#/srm/purchase-orders/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 采购订单详情 | `/?srmApiMode=real&v=581#/srm/purchase-orders/detail/610003` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 送货通知列表 | `/?srmApiMode=real&v=581#/srm/delivery-notices/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 履约结果列表 | `/?srmApiMode=real&v=581#/srm/fulfillment-results/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 对账单列表 | `/?srmApiMode=real&v=581#/srm/reconciliations/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 发票登记列表 | `/?srmApiMode=real&v=581#/srm/invoices/list` | alpha_buyer | PASS | 否 | PASS | 未生成 |
| 供应商门户首页 | `/?srmApiMode=real&v=581#/srm/portal/home` | alpha_supplier | PASS | 否 | PASS | 未生成 |
| 我的企业信息 | `/?srmApiMode=real&v=581#/srm/portal/my-profile` | alpha_supplier | PASS | 否 | PASS | 未生成 |
| 我的资质信息 | `/?srmApiMode=real&v=581#/srm/portal/my-qualifications` | alpha_supplier | PASS | 否 | PASS | 未生成 |
| 顶部用户区 | `/?srmApiMode=real&v=581#/dashboard` | alpha_admin | PASS | 否 | PASS | 未生成 |
| 左侧菜单折叠展开 | `/?srmApiMode=real&v=581#/dashboard` | alpha_admin | PASS | 否 | PASS | 未生成 |

## 前端资源检查

以下资源均返回 HTTP 200 且 `charset=utf-8`：

- `/src/main.js`
- `/src/config/menu.js`
- `/src/config/routes.js`
- `/src/views/srm/dashboard.js`
- `/src/views/srm/suppliers.js`
- `/src/views/srm/sourcing.js`
- `/src/views/srm/purchase-orders.js`
- `/src/views/srm/delivery-notices.js`
- `/src/views/srm/fulfillment-settlement.js`
- `/src/views/srm/supplier-portal.js`
- `/src/pages/placeholders.js`
- `/src/styles.css`

## 乱码检查

对 `frontend/src` 与 `frontend/scripts/preview-api.mjs` 执行乱码关键字扫描，未发现以下字符：

```text
澶、鍝、绋、锛、鐨、鍗、璧、鎺、渚、搴、棰、�
```

## 未完成项

- 未生成浏览器截图文件。
- 未采集浏览器 Console error。
- 建议 5.9 使用独立 Playwright/Chrome 调试环境补齐截图证据。
