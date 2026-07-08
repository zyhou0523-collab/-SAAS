# SRM 采购订单 Real Backend Baseline 说明

## 后端目录

`backend/module-srm/src/main/java/com/supplychain/saas/module/srm`

## 新增 Controller

- `SrmPurchaseOrderController`
- `SrmOrderConfirmController`
- `SrmPurchaseOrderEventController`

## 新增 Service

- `SrmPurchaseOrderService`
- `SrmPurchaseOrderServiceImpl`
- `SrmOrderConfirmService`
- `SrmOrderConfirmServiceImpl`
- `SrmPurchaseOrderEventService`
- `SrmPurchaseOrderEventServiceImpl`

## 新增 Mapper

- `SrmPurchaseOrderMapper`
- `SrmPurchaseOrderLineMapper`
- `SrmOrderConfirmMapper`
- `SrmOrderChangeRecordMapper`
- `SrmPurchaseOrderEventMapper`

## 新增 Domain / DTO / VO

覆盖采购订单、采购订单行、供应商确认、变更记录和采购订单事件。

## 验证状态

当前代码为 Real Backend Mode 骨架，已按 Spring Boot / MyBatis / RuoYi 兼容分层沉淀。由于当前环境未完成 JDK、Maven、MySQL、Docker 运行态验证，本阶段未执行真实后端启动和数据库连通测试。
