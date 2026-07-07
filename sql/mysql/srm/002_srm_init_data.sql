-- SRM V1 dashboard baseline initialization data.

INSERT IGNORE INTO srm_module_config
(tenant_id, module_code, config_key, config_value, status, create_by, remark)
VALUES
('T10001', 'SRM', 'portal.enabled', 'true', '0', 'system', 'Alpha tenant supplier portal enabled'),
('T10001', 'SRM', 'wms.sync.enabled', 'true', '0', 'system', 'Alpha tenant WMS sync preview enabled'),
('T10002', 'SRM', 'portal.enabled', 'true', '0', 'system', 'Beta tenant supplier portal enabled'),
('T10002', 'SRM', 'wms.sync.enabled', 'false', '0', 'system', 'Beta tenant WMS sync reserved');

INSERT IGNORE INTO srm_dashboard_config
(tenant_id, role_code, widget_code, widget_name, visible, sort_order, status, create_by)
VALUES
('T10001', 'TENANT_ADMIN', 'SUMMARY', 'SRM 汇总指标', '1', 10, '0', 'system'),
('T10001', 'TENANT_ADMIN', 'ORDER_STATUS', '采购订单状态分布', '1', 20, '0', 'system'),
('T10001', 'TENANT_ADMIN', 'DELIVERY_STATUS', '送货单状态分布', '1', 30, '0', 'system'),
('T10001', 'BUYER', 'SUMMARY', 'SRM 汇总指标', '1', 10, '0', 'system'),
('T10001', 'BUYER', 'RECENT_ORDERS', '最近采购订单', '1', 40, '0', 'system'),
('T10001', 'WAREHOUSE', 'RECENT_DELIVERIES', '最近送货单', '1', 40, '0', 'system'),
('T10001', 'SUPPLIER', 'PORTAL_TODO', '供应商门户待办', '1', 10, '0', 'system'),
('T10002', 'TENANT_ADMIN', 'SUMMARY', 'SRM 汇总指标', '1', 10, '0', 'system'),
('T10002', 'BUYER', 'RECENT_ORDERS', '最近采购订单', '1', 40, '0', 'system'),
('T10002', 'SUPPLIER', 'PORTAL_TODO', '供应商门户待办', '1', 10, '0', 'system');
