-- SRM V1 dashboard demo data for Preview Mode and early Real Backend Mode.

INSERT INTO srm_dashboard_metric_demo
(tenant_id, supplier_id, metric_type, metric_key, metric_label, metric_value_decimal, sort_order, create_by)
VALUES
('T10001', NULL, 'SUMMARY', 'pending_order_confirm_count', '待确认采购订单数量', 8, 10, 'system'),
('T10001', NULL, 'SUMMARY', 'pending_inquiry_quote_count', '待报价询价单数量', 5, 20, 'system'),
('T10001', NULL, 'SUMMARY', 'pending_delivery_order_count', '待送货订单数量', 12, 30, 'system'),
('T10001', NULL, 'SUMMARY', 'pending_wms_sync_count', '待同步 WMS 送货单数量', 3, 40, 'system'),
('T10001', NULL, 'SUMMARY', 'pending_reconciliation_count', '待对账数量', 4, 50, 'system'),
('T10001', NULL, 'SUMMARY', 'abnormal_receipt_count', '异常收货数量', 2, 60, 'system'),
('T10001', NULL, 'SUMMARY', 'supplier_count', '供应商数量', 38, 70, 'system'),
('T10001', NULL, 'SUMMARY', 'monthly_po_amount', '本月采购订单金额', 1285600.75, 80, 'system'),
('T10001', '111001', 'SUMMARY', 'pending_order_confirm_count', '待确认采购订单数量', 3, 10, 'system'),
('T10001', '111001', 'SUMMARY', 'pending_inquiry_quote_count', '待报价询价单数量', 2, 20, 'system'),
('T10001', '111001', 'SUMMARY', 'pending_delivery_order_count', '待送货订单数量', 4, 30, 'system'),
('T10001', '111001', 'SUMMARY', 'pending_wms_sync_count', '待同步 WMS 送货单数量', 1, 40, 'system'),
('T10001', '111001', 'SUMMARY', 'pending_reconciliation_count', '待对账数量', 1, 50, 'system'),
('T10001', '111001', 'SUMMARY', 'abnormal_receipt_count', '异常收货数量', 1, 60, 'system'),
('T10001', '111001', 'SUMMARY', 'supplier_count', '供应商数量', 1, 70, 'system'),
('T10001', '111001', 'SUMMARY', 'monthly_po_amount', '本月采购订单金额', 386000.50, 80, 'system'),
('T10002', NULL, 'SUMMARY', 'pending_order_confirm_count', '待确认采购订单数量', 4, 10, 'system'),
('T10002', NULL, 'SUMMARY', 'pending_inquiry_quote_count', '待报价询价单数量', 2, 20, 'system'),
('T10002', NULL, 'SUMMARY', 'pending_delivery_order_count', '待送货订单数量', 6, 30, 'system'),
('T10002', NULL, 'SUMMARY', 'pending_wms_sync_count', '待同步 WMS 送货单数量', 1, 40, 'system'),
('T10002', NULL, 'SUMMARY', 'pending_reconciliation_count', '待对账数量', 2, 50, 'system'),
('T10002', NULL, 'SUMMARY', 'abnormal_receipt_count', '异常收货数量', 1, 60, 'system'),
('T10002', NULL, 'SUMMARY', 'supplier_count', '供应商数量', 21, 70, 'system'),
('T10002', NULL, 'SUMMARY', 'monthly_po_amount', '本月采购订单金额', 745200, 80, 'system'),
('T10002', '121001', 'SUMMARY', 'pending_order_confirm_count', '待确认采购订单数量', 1, 10, 'system'),
('T10002', '121001', 'SUMMARY', 'pending_inquiry_quote_count', '待报价询价单数量', 1, 20, 'system'),
('T10002', '121001', 'SUMMARY', 'pending_delivery_order_count', '待送货订单数量', 2, 30, 'system'),
('T10002', '121001', 'SUMMARY', 'pending_wms_sync_count', '待同步 WMS 送货单数量', 0, 40, 'system'),
('T10002', '121001', 'SUMMARY', 'pending_reconciliation_count', '待对账数量', 1, 50, 'system'),
('T10002', '121001', 'SUMMARY', 'abnormal_receipt_count', '异常收货数量', 0, 60, 'system'),
('T10002', '121001', 'SUMMARY', 'supplier_count', '供应商数量', 1, 70, 'system'),
('T10002', '121001', 'SUMMARY', 'monthly_po_amount', '本月采购订单金额', 185600, 80, 'system');

INSERT INTO srm_dashboard_metric_demo
(tenant_id, supplier_id, metric_type, metric_key, status_code, status_label, metric_value_decimal, sort_order, create_by)
VALUES
('T10001', NULL, 'ORDER_STATUS', 'SUPPLIER_CONFIRMING', 'SUPPLIER_CONFIRMING', '待供应商确认', 8, 10, 'system'),
('T10001', NULL, 'ORDER_STATUS', 'CONFIRMED', 'CONFIRMED', '已确认', 16, 20, 'system'),
('T10001', NULL, 'ORDER_STATUS', 'DELIVERING', 'DELIVERING', '送货中', 12, 30, 'system'),
('T10001', NULL, 'ORDER_STATUS', 'RECEIVING', 'RECEIVING', '收货中', 7, 40, 'system'),
('T10001', NULL, 'ORDER_STATUS', 'COMPLETED', 'COMPLETED', '已完成', 24, 50, 'system'),
('T10001', '111001', 'ORDER_STATUS', 'SUPPLIER_CONFIRMING', 'SUPPLIER_CONFIRMING', '待供应商确认', 3, 110, 'system'),
('T10001', '111001', 'ORDER_STATUS', 'CONFIRMED', 'CONFIRMED', '已确认', 5, 120, 'system'),
('T10001', '111001', 'ORDER_STATUS', 'DELIVERING', 'DELIVERING', '送货中', 4, 130, 'system'),
('T10001', '111001', 'ORDER_STATUS', 'COMPLETED', 'COMPLETED', '已完成', 9, 140, 'system'),
('T10001', NULL, 'DELIVERY_STATUS', 'SUBMITTED', 'SUBMITTED', '已提交', 6, 10, 'system'),
('T10001', NULL, 'DELIVERY_STATUS', 'SYNCING_WMS', 'SYNCING_WMS', '同步 WMS 中', 3, 20, 'system'),
('T10001', NULL, 'DELIVERY_STATUS', 'SYNCED_WMS', 'SYNCED_WMS', '已同步 WMS', 9, 30, 'system'),
('T10001', NULL, 'DELIVERY_STATUS', 'RECEIVED', 'RECEIVED', '已收货', 18, 40, 'system'),
('T10001', '111001', 'DELIVERY_STATUS', 'SUBMITTED', 'SUBMITTED', '已提交', 2, 110, 'system'),
('T10001', '111001', 'DELIVERY_STATUS', 'SYNCING_WMS', 'SYNCING_WMS', '同步 WMS 中', 1, 120, 'system'),
('T10001', '111001', 'DELIVERY_STATUS', 'SYNCED_WMS', 'SYNCED_WMS', '已同步 WMS', 3, 130, 'system'),
('T10001', '111001', 'DELIVERY_STATUS', 'RECEIVED', 'RECEIVED', '已收货', 7, 140, 'system'),
('T10002', NULL, 'ORDER_STATUS', 'SUPPLIER_CONFIRMING', 'SUPPLIER_CONFIRMING', '待供应商确认', 4, 10, 'system'),
('T10002', NULL, 'ORDER_STATUS', 'CONFIRMED', 'CONFIRMED', '已确认', 11, 20, 'system'),
('T10002', NULL, 'ORDER_STATUS', 'DELIVERING', 'DELIVERING', '送货中', 6, 30, 'system'),
('T10002', NULL, 'ORDER_STATUS', 'COMPLETED', 'COMPLETED', '已完成', 17, 40, 'system'),
('T10002', '121001', 'ORDER_STATUS', 'SUPPLIER_CONFIRMING', 'SUPPLIER_CONFIRMING', '待供应商确认', 1, 110, 'system'),
('T10002', '121001', 'ORDER_STATUS', 'DELIVERING', 'DELIVERING', '送货中', 2, 120, 'system'),
('T10002', '121001', 'ORDER_STATUS', 'COMPLETED', 'COMPLETED', '已完成', 6, 130, 'system'),
('T10002', NULL, 'DELIVERY_STATUS', 'SUBMITTED', 'SUBMITTED', '已提交', 3, 10, 'system'),
('T10002', NULL, 'DELIVERY_STATUS', 'SYNCED_WMS', 'SYNCED_WMS', '已同步 WMS', 5, 20, 'system'),
('T10002', NULL, 'DELIVERY_STATUS', 'RECEIVED', 'RECEIVED', '已收货', 12, 30, 'system'),
('T10002', '121001', 'DELIVERY_STATUS', 'SUBMITTED', 'SUBMITTED', '已提交', 1, 110, 'system'),
('T10002', '121001', 'DELIVERY_STATUS', 'SYNCED_WMS', 'SYNCED_WMS', '已同步 WMS', 2, 120, 'system'),
('T10002', '121001', 'DELIVERY_STATUS', 'RECEIVED', 'RECEIVED', '已收货', 5, 130, 'system');

INSERT INTO srm_dashboard_metric_demo
(tenant_id, supplier_id, metric_type, metric_key, document_no, ref_document_no, supplier_name, amount, status_code, secondary_status_code, biz_date, biz_time, severity, title, owner, sort_order, create_by)
VALUES
('T10001', '111001', 'RECENT_ORDER', 'PO-A202607070001', 'PO-A202607070001', NULL, 'CATL 电芯供应商', 186000.50, 'SUPPLIER_CONFIRMING', 'PENDING', '2026-07-12', '2026-07-07 10:10:00', NULL, NULL, NULL, 10, 'system'),
('T10001', '111002', 'RECENT_ORDER', 'PO-A202607070002', 'PO-A202607070002', NULL, 'DHL 仓储物流', 42800, 'CONFIRMED', 'CONFIRMED', '2026-07-10', '2026-07-07 09:20:00', NULL, NULL, NULL, 20, 'system'),
('T10001', '111001', 'RECENT_DELIVERY', 'ASN-A202607070001', 'ASN-A202607070001', 'PO-A202607060021', 'CATL 电芯供应商', NULL, 'SYNCING_WMS', 'FAILED', '2026-07-09', '2026-07-09 09:30:00', NULL, NULL, NULL, 10, 'system'),
('T10001', '111002', 'RECENT_DELIVERY', 'ASN-A202607070002', 'ASN-A202607070002', 'PO-A202607070002', 'DHL 仓储物流', NULL, 'SYNCED_WMS', 'SUCCESS', '2026-07-10', '2026-07-10 14:00:00', NULL, NULL, NULL, 20, 'system'),
('T10001', '111001', 'ALERT', 'WMS_SYNC_FAILED', NULL, NULL, 'CATL 电芯供应商', NULL, 'WMS_SYNC_FAILED', NULL, '2026-07-07', '2026-07-07 15:10:00', 'HIGH', '送货单 ASN-A202607070001 同步 WMS 失败', 'alpha_warehouse', 10, 'system'),
('T10001', '111001', 'ALERT', 'RECEIPT_EXCEPTION', NULL, NULL, 'CATL 电芯供应商', NULL, 'RECEIPT_EXCEPTION', NULL, '2026-07-07', '2026-07-07 11:35:00', 'MEDIUM', 'PO-A202607060021 收货数量存在差异', 'alpha_buyer', 20, 'system'),
('T10002', '121001', 'RECENT_ORDER', 'PO-B202607070008', 'PO-B202607070008', NULL, 'CATL 华南供应商', 185600, 'SUPPLIER_CONFIRMING', 'PENDING', '2026-07-14', '2026-07-07 11:00:00', NULL, NULL, NULL, 10, 'system'),
('T10002', '121001', 'RECENT_DELIVERY', 'ASN-B202607070006', 'ASN-B202607070006', 'PO-B202607060011', 'CATL 华南供应商', NULL, 'SYNCED_WMS', 'SUCCESS', '2026-07-11', '2026-07-11 13:30:00', NULL, NULL, NULL, 10, 'system'),
('T10002', '121001', 'ALERT', 'ORDER_CONFIRM_TIMEOUT', NULL, NULL, 'CATL 华南供应商', NULL, 'ORDER_CONFIRM_TIMEOUT', NULL, '2026-07-07', '2026-07-07 10:20:00', 'MEDIUM', 'PO-B202607070008 已超过 24 小时未确认', 'beta_buyer', 10, 'system');
