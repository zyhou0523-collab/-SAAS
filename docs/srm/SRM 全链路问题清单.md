# SRM 全链路问题清单

验证日期：2026-07-14

## P0

无。

## P1

无未关闭项。

已关闭项：

- Preview API 缺少 `/api/srm/price-compare` 列表接口，导致 Preview Mode 价格对比列表验证 404。
- 处理结果：已在 `frontend/scripts/preview-api.mjs` 增加列表接口，复用 `listInquiries` 和 `pageResult`，在 `18080` 回归通过。

## P2

- 浏览器自动化插件在本机连续超时，页面抽检未形成稳定截图证据。
  - 影响：不影响 WEB 服务与 API 验证，但建议 5.9 用稳定 Playwright 环境补截图。
- `/api/srm/fulfillment-results/exceptions` 返回数组，不是统一分页对象。
  - 影响：不阻断主列表页，建议 5.9 统一接口响应契约。
- 写操作未做完整端到端回归。
  - 原因：本轮避免污染 MySQL 基线数据。
  - 建议：5.9 使用独立测试租户或事务回滚脚本验证新增、提交、确认、关闭等操作。

## P3

- 8080 Preview API 旧进程无法在授权超时情况下自动停止。
  - 当前处理：修复代码已在 `18080` 临时端口回归通过。
  - 建议：手动停止旧 8080 进程后执行 `cd frontend && npm run api`。
- Docker Mode 未在本轮验证。
  - 建议：5.9 封版前补 `docker compose up` 与健康检查。

## 是否阻断 5.9

不阻断进入 5.9 封版准备。
