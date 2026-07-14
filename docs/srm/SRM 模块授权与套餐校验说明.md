# SRM 模块授权与套餐校验说明

## 目标

阶段 5.7 增加 SRM 独立模块授权读取能力，为后续“按租户套餐开通 SRM 子功能”提供基线。

## 数据来源

Real Backend 优先读取：

- `platform_tenant`
- `platform_package`
- `platform_tenant_module`
- `platform_module`

Preview Mode 使用前端 mock foundation 数据兜底。

## 当前接口

- `GET /api/srm/module-license/current`
- `GET /api/srm/module-license/features`
- `GET /api/platform/modules/current-tenant`

## 当前功能开关

- `supplier.portal`
- `supplier.portal.quotation`
- `supplier.portal.orderConfirm`
- `supplier.portal.deliveryNotice`
- `supplier.portal.reconciliation`
- `supplier.portal.invoice`

本阶段只读取授权并展示，不做强制拦截。后续如进入商业授权治理，可在路由守卫、按钮权限和后端服务层增加统一授权校验。
