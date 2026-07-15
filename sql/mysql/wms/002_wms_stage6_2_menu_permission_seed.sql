-- WMS Stage 6.2 module authorization, menu and permission seed.
-- This script is additive and safe to re-run on the platform foundation schema.

SET NAMES utf8mb4;

INSERT INTO platform_module (module_code, module_name, module_type, status)
VALUES ('WMS', 'WMS Warehouse Management', 'BUSINESS', 'ENABLED')
ON DUPLICATE KEY UPDATE module_name = VALUES(module_name), module_type = VALUES(module_type), status = VALUES(status);

INSERT IGNORE INTO platform_tenant_module (tenant_id, module_code, enabled, expire_time, remark) VALUES
  ('T10001', 'WMS', 1, '2027-07-06', 'Stage 6.2 WMS enabled demo tenant'),
  ('T10002', 'WMS', 0, '2027-07-06', 'Stage 6.2 WMS disabled demo tenant');

INSERT IGNORE INTO platform_menu
  (menu_id, parent_id, menu_name, path, module_code, permission_code, menu_type, sort_order, status)
VALUES
  ('wms', NULL, 'WMS Warehouse Management', NULL, 'WMS', 'wms:view', 'GROUP', 500, 'ENABLED'),
  ('wms-dashboard', 'wms', 'WMS Home', '/wms/dashboard', 'WMS', 'wms:view', 'MENU', 501, 'ENABLED'),
  ('wms-master', 'wms', 'Master Data', NULL, 'WMS', 'wms:master:view', 'GROUP', 510, 'ENABLED'),
  ('wms-warehouses', 'wms-master', 'Warehouses', '/wms/warehouses/list', 'WMS', 'wms:master:view', 'MENU', 511, 'ENABLED'),
  ('wms-areas', 'wms-master', 'Areas', '/wms/areas/list', 'WMS', 'wms:master:view', 'MENU', 512, 'ENABLED'),
  ('wms-locations', 'wms-master', 'Locations', '/wms/locations/list', 'WMS', 'wms:master:view', 'MENU', 513, 'ENABLED'),
  ('wms-inbound', 'wms', 'Inbound', NULL, 'WMS', 'wms:inbound:view', 'GROUP', 520, 'ENABLED'),
  ('wms-inbound-orders', 'wms-inbound', 'Arrival Notices', '/wms/inbound-orders/list', 'WMS', 'wms:inbound:view', 'MENU', 521, 'ENABLED'),
  ('wms-receipts', 'wms-inbound', 'Receipts', '/wms/receipts/list', 'WMS', 'wms:inbound:view', 'MENU', 522, 'ENABLED'),
  ('wms-outbound', 'wms', 'Outbound', NULL, 'WMS', 'wms:outbound:view', 'GROUP', 530, 'ENABLED'),
  ('wms-outbound-orders', 'wms-outbound', 'Shipping Orders', '/wms/outbound-orders/list', 'WMS', 'wms:outbound:view', 'MENU', 531, 'ENABLED'),
  ('wms-pick-tasks', 'wms-outbound', 'Pick Tasks', '/wms/pick-tasks/list', 'WMS', 'wms:outbound:view', 'MENU', 532, 'ENABLED'),
  ('wms-shipments', 'wms-outbound', 'Shipments', '/wms/shipments/list', 'WMS', 'wms:outbound:view', 'MENU', 533, 'ENABLED'),
  ('wms-inventory', 'wms', 'Inventory', NULL, 'WMS', 'wms:inventory:view', 'GROUP', 540, 'ENABLED'),
  ('wms-inventories', 'wms-inventory', 'Inventory Query', '/wms/inventories/list', 'WMS', 'wms:inventory:view', 'MENU', 541, 'ENABLED'),
  ('wms-inventory-transactions', 'wms-inventory', 'Inventory Transactions', '/wms/inventory-transactions/list', 'WMS', 'wms:inventory:view', 'MENU', 542, 'ENABLED'),
  ('wms-sns', 'wms-inventory', 'SN Management', '/wms/sns/list', 'WMS', 'wms:inventory:view', 'MENU', 543, 'ENABLED'),
  ('wms-stocktake', 'wms', 'Stocktake', NULL, 'WMS', 'wms:stocktake:view', 'GROUP', 550, 'ENABLED'),
  ('wms-stocktakes', 'wms-stocktake', 'Stocktake Orders', '/wms/stocktakes/list', 'WMS', 'wms:stocktake:view', 'MENU', 551, 'ENABLED'),
  ('wms-transfer', 'wms', 'Transfer', NULL, 'WMS', 'wms:transfer:view', 'GROUP', 560, 'ENABLED'),
  ('wms-transfers', 'wms-transfer', 'Transfer Orders', '/wms/transfers/list', 'WMS', 'wms:transfer:view', 'MENU', 561, 'ENABLED'),
  ('wms-mobile', 'wms', 'Mobile Operations', '/wms/mobile/operations', 'WMS', 'wms:mobile:view', 'MENU', 570, 'ENABLED');

INSERT IGNORE INTO platform_role_menu (role_id, menu_id, tenant_id)
SELECT role_id, menu_id, tenant_id
FROM (
  SELECT 'R-PLATFORM-SUPER' role_id, menu_id, NULL tenant_id FROM platform_menu WHERE module_code = 'WMS'
  UNION ALL SELECT 'R-A-ADMIN', menu_id, 'T10001' FROM platform_menu WHERE module_code = 'WMS'
  UNION ALL SELECT 'R-A-WH', menu_id, 'T10001' FROM platform_menu WHERE module_code = 'WMS'
) wms_role_menu;

INSERT IGNORE INTO platform_tenant_menu (tenant_id, menu_id, enabled, remark) VALUES
  ('T10001', 'wms', 1, 'Stage 6.2 WMS menu enabled'),
  ('T10002', 'wms', 0, 'Stage 6.2 WMS menu disabled');
