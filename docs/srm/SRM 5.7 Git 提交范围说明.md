# SRM 5.7 Git 提交范围说明

整理日期：2026-07-14

## 1. 当前分支

- 分支：`codex/srm-stage5.7-supplier-portal`
- 基线 HEAD：`e01447d42dd60eeac2c979ec40acf91bd98295b8`

## 2. 本次应提交范围

本次 5.7.1 提交应包含：

- 供应商门户后端 Controller、Service、Mapper、VO、DTO。
- 供应商数据隔离服务。
- SRM 模块授权 Controller、Service、Mapper、VO。
- 供应商门户前端页面和数据 adapter。
- 供应商门户 Preview API。
- 供应商门户菜单显示与入口补齐。
- `FoundationController` 当前租户模块接口。
- `FoundationDemoDataStore` 供应商 QC 演示账号补齐。
- SRM 供应商门户 MySQL migration。
- 5.7 与 5.7.1 相关验收文档。

## 3. 不应提交范围

本次不应主动提交以下非 5.7 范围文件，除非后续确认需要统一收口：

- `.env.example`
- deploy 配置变更
- 5.6.9、5.6.11 等历史阶段验证文档变更
- 编码修复专项报告
- `target`、`dist`、`node_modules`、本地日志或缓存

## 4. 敏感信息扫描

已扫描：

- 真实 MySQL 密码：未发现写入项目文件。
- token / GitHub token / 私钥：未发现。
- `node_modules`、`dist`、`target`：未纳入提交范围。
- `.env` 真实配置：未纳入提交范围。

扫描命中项均为占位符或 demo 密码，例如 `<mysql-password>`、`change-me-local`、`admin123` 演示账号密码。

## 5. 提交建议

建议提交信息：

`feat: complete SRM supplier portal permissions and module licensing`

本轮不 push，等待人工确认后再推送远程。
