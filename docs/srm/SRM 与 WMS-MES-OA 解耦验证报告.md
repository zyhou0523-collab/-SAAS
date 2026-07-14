# SRM 与 WMS-MES-OA 解耦验证报告

验证日期：2026-07-14

## 验证目的

确认 SRM 可作为独立业务模块运行，不依赖 WMS、MES、OA 的启用状态。

## 授权状态

| 租户 | SRM | WMS | MES |
| --- | ---: | ---: | ---: |
| T10001 / ALPHA | 1 | 1 | 0 |
| T10002 / BETA | 1 | 0 | 1 |

## 验证结果

- ALPHA：MES 未启用，SRM 询价、订单、供应商门户接口可用。
- BETA：WMS 未启用，SRM 供应商门户首页、供应商订单列表可用。
- SRM 送货通知保留 WMS 集成字段和集成日志，但主流程不要求 WMS 已授权。
- 当前项目未发现 SRM 对 OA 的运行时强依赖；文件、消息、日志能力使用平台底座。

## 关键证据

- BETA 供应商门户 dashboard：`code=0`，tenantId=`T10002`。
- BETA 供应商门户采购订单：total=2，tenantId=`T10002`，supplierId=`121001`。
- `srm_module_config` 中 BETA `wms.sync.enabled=false`，但 SRM portal 配置仍为启用。

## 结论

SRM 与 WMS/MES/OA 达到 5.8 阶段的模块解耦验收要求。
