# SRM 供应商门户 5.7 验证清单

## Preview Mode

- 启动 `npm run api`
- 启动 `npm run dev`
- 访问 `http://127.0.0.1:5188/?srmApiMode=preview#/srm/portal/home`
- 使用 `alpha_supplier / admin123` 登录
- 验证门户首页、待办、询价、报价、订单、送货、履约、对账、发票均可打开

## Real Backend Mode

- 启动 Spring Boot 后端
- 访问 `http://127.0.0.1:5188/?srmApiMode=real#/srm/portal/home`
- 验证 `GET /api/srm/supplier-portal/dashboard`
- 验证 `GET /api/srm/module-license/current`

## 数据隔离

- `alpha_supplier` 只看 ALPHA 供应商绑定数据
- `beta_supplier` 只看 BETA 供应商绑定数据
- `beta_supplier_qc` 可看多个绑定供应商
- 不允许通过请求参数扩大 `supplier_id` 范围

## 数据库

- 执行 5.7 migration 后，确认 `platform_module.module_name` 中文正常
- 确认 `platform_menu` 存在 `srm-portal-*`
- 确认 `srm_supplier_user` 存在供应商账号绑定
- 确认 `srm_module_config` 存在 `supplier.portal.enabled`
