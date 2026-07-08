# Git 工作区整理与提交说明

## 变更分类

- 5.6.9 文档: Real Backend Mode 启动验证、问题清单与整改建议。
- 5.6.10 前端修复: SRM 菜单展开、订单变更记录展示、列表/详情分离相关文档与前端文件。
- 5.6.11 后端联调修复: mapper、schema、SQL migration、Real Backend 接口验证文档。
- 5.6.12 API 接入: PageResult、SRM adapters、统一 API client、详情 VO 明细装配、supplier 演示数据修复。
- 5.6.13 本轮修复: 顶部栏 HTML 修复、前端请求头 `X-Data-Scope`、模块版本缓存刷新、后端 supplierScoped mapper 过滤、租户账号页面回归文档。
- SQL migration: MDM supplier 审计字段对齐、缺失 MDM supplier 演示数据补齐。
- `frontend/package-lock.json`: 当前项目使用 npm，且无 `pnpm-lock.yaml` / `yarn.lock`，可提交。

## 不应提交内容

- `node_modules`
- `dist`
- `target`
- 本地日志
- 本地 `.env`
- token、私钥、真实生产密码

## 提交建议

本轮封版建议一次性提交当前 5.6.9 至 5.6.13 的累计代码、SQL、文档变更。提交信息:

`chore: validate SRM real backend tenant pages and prepare for 5.7`
