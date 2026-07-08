# SRM 送货通知 Real Backend Baseline 说明

## 后端骨架

- `SrmDeliveryNoticeController`
- `SrmDeliveryIntegrationController`
- `SrmDeliveryNoticeService`
- `SrmDeliveryNoticeServiceImpl`
- `SrmDeliveryIntegrationService`
- `SrmDeliveryIntegrationServiceImpl`
- `SrmDeliveryNoticeMapper`
- `SrmDeliveryNoticeLineMapper`
- `SrmDeliveryIntegrationLogMapper`

## DTO / VO / Entity

已补齐送货通知查询、保存、提交、事件发送、结果、日志、可交付采购订单等 DTO/VO/Entity。

## 待正式环境验证

- Spring Boot 启动。
- MyBatis XML 或注解 SQL 落地。
- `tenant_id` 拦截器自动追加条件。
- 供应商用户 `supplier_id` 二次校验。
- MySQL migration 执行。
- 接口文档生成。

## 当前环境限制

- `java -version`：当前机器未识别 `java`。
- `mvn -v`：当前机器未识别 `mvn`。
- `npm run build`：当前前端项目未配置 `build` script，当前预览仍使用 `npm run dev`。
- 本轮已完成代码、SQL、migration 与文档基线，但正式后端运行态、MySQL 执行态和 Docker 部署态仍需在具备环境后验证。
