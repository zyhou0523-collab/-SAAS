package com.supplychain.saas.module.wms.mapper;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import java.util.Map;

public final class WmsPersistenceReadModelSqlProvider {

    private WmsPersistenceReadModelSqlProvider() {
    }

    public static String selectRows(Map<String, Object> params) {
        WmsResourceSql spec = spec(String.valueOf(params.get("resource")));
        WmsPageQuery query = (WmsPageQuery) params.get("query");
        int offset = (int) params.get("offset");
        int pageSize = (int) params.get("pageSize");
        return spec.selectClause() + " " + spec.fromClause()
            + where(spec, query, false)
            + " ORDER BY " + spec.orderBy()
            + " LIMIT " + pageSize + " OFFSET " + offset;
    }

    public static String countRows(Map<String, Object> params) {
        WmsResourceSql spec = spec(String.valueOf(params.get("resource")));
        WmsPageQuery query = (WmsPageQuery) params.get("query");
        return "SELECT COUNT(1) " + spec.fromClause() + where(spec, query, false);
    }

    public static String selectDetail(Map<String, Object> params) {
        WmsResourceSql spec = spec(String.valueOf(params.get("resource")));
        return spec.selectClause() + " " + spec.fromClause()
            + " WHERE " + spec.alias() + ".del_flag = '0'"
            + optionalTenant("tenantId", spec.alias())
            + " AND (" + spec.idColumn() + " = #{id} OR " + spec.codeColumn() + " = #{id})"
            + " LIMIT 1";
    }

    private static String where(WmsResourceSql spec, WmsPageQuery query, boolean detail) {
        StringBuilder sql = new StringBuilder(" WHERE ").append(spec.alias()).append(".del_flag = '0'");
        if (!blank(query.tenantId())) {
            sql.append(" AND ").append(spec.alias()).append(".tenant_id = #{query.tenantId}");
        }
        if (!blank(query.keyword())) {
            sql.append(" AND (").append(spec.codeColumn()).append(" LIKE CONCAT('%', #{query.keyword}, '%')")
                .append(" OR ").append(spec.nameColumn()).append(" LIKE CONCAT('%', #{query.keyword}, '%')");
            if (spec.materialColumn() != null) {
                sql.append(" OR ").append(spec.materialColumn()).append(" LIKE CONCAT('%', #{query.keyword}, '%')");
            }
            if (spec.sourceNoColumn() != null) {
                sql.append(" OR ").append(spec.sourceNoColumn()).append(" LIKE CONCAT('%', #{query.keyword}, '%')");
            }
            sql.append(")");
        }
        if (!blank(query.status()) && spec.statusColumn() != null) {
            sql.append(" AND ").append(spec.statusColumn()).append(" = #{query.status}");
        }
        if (!blank(query.warehouseId()) && spec.warehouseIdColumn() != null) {
            sql.append(" AND ").append(spec.warehouseIdColumn()).append(" = #{query.warehouseId}");
        }
        if (!blank(query.warehouseCode()) && spec.warehouseCodeColumn() != null) {
            sql.append(" AND ").append(spec.warehouseCodeColumn()).append(" = #{query.warehouseCode}");
        }
        if (!blank(query.areaId()) && spec.areaIdColumn() != null) {
            sql.append(" AND ").append(spec.areaIdColumn()).append(" = #{query.areaId}");
        }
        if (!blank(query.locationId()) && spec.locationIdColumn() != null) {
            sql.append(" AND ").append(spec.locationIdColumn()).append(" = #{query.locationId}");
        }
        if (!blank(query.materialCode()) && spec.materialColumn() != null) {
            sql.append(" AND ").append(spec.materialColumn()).append(" = #{query.materialCode}");
        }
        if (!blank(query.supplierCode()) && spec.supplierColumn() != null) {
            sql.append(" AND ").append(spec.supplierColumn()).append(" = #{query.supplierCode}");
        }
        if (!blank(query.customerCode()) && spec.customerColumn() != null) {
            sql.append(" AND ").append(spec.customerColumn()).append(" = #{query.customerCode}");
        }
        if (!blank(query.dateFrom()) && spec.dateColumn() != null) {
            sql.append(" AND ").append(spec.dateColumn()).append(" >= #{query.dateFrom}");
        }
        if (!blank(query.dateTo()) && spec.dateColumn() != null) {
            sql.append(" AND ").append(spec.dateColumn()).append(" < DATE_ADD(#{query.dateTo}, INTERVAL 1 DAY)");
        }
        return sql.toString();
    }

    private static String optionalTenant(String paramName, String alias) {
        return " AND (#{%s} IS NULL OR #{%s} = '' OR %s.tenant_id = #{%s})".formatted(paramName, paramName, alias, paramName);
    }

    private static WmsResourceSql spec(String resource) {
        return switch (resource) {
            case "warehouses" -> new WmsResourceSql(
                "w", "CAST(w.warehouse_id AS CHAR)", "w.warehouse_code", "w.warehouse_name", "w.status",
                "w.warehouse_id", "w.warehouse_code", null, null, null, null, null, null, "w.create_time", "w.update_time DESC",
                """
                SELECT 'warehouses' resource, CAST(w.warehouse_id AS CHAR) id, w.warehouse_code code, w.warehouse_name name,
                       w.tenant_id tenantId, w.status status, w.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       NULL areaCode, NULL areaName, NULL locationCode, NULL locationName, NULL materialCode, NULL materialName,
                       NULL unitCode, NULL totalQty, NULL availableQty, NULL allocatedQty, NULL frozenQty, NULL batchNo,
                       NULL snCode, NULL sourceModule, NULL sourceBusinessNo, NULL supplierCode, NULL supplierName,
                       NULL customerCode, NULL customerName, DATE_FORMAT(w.create_time, '%Y-%m-%d') businessDate,
                       w.mdm_warehouse_id mdmWarehouseId, w.remark remark
                """,
                "FROM wms_warehouse w"
            );
            case "areas" -> new WmsResourceSql(
                "a", "CAST(a.area_id AS CHAR)", "a.area_code", "a.area_name", "a.status",
                "a.warehouse_id", "a.warehouse_code", "a.area_id", null, null, null, null, null, "a.create_time", "a.update_time DESC",
                """
                SELECT 'areas' resource, CAST(a.area_id AS CHAR) id, a.area_code code, a.area_name name,
                       a.tenant_id tenantId, a.status status, a.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       a.area_code areaCode, a.area_name areaName, NULL locationCode, NULL locationName, NULL materialCode, NULL materialName,
                       NULL unitCode, NULL totalQty, NULL availableQty, NULL allocatedQty, NULL frozenQty, NULL batchNo,
                       NULL snCode, NULL sourceModule, NULL sourceBusinessNo, NULL supplierCode, NULL supplierName,
                       NULL customerCode, NULL customerName, DATE_FORMAT(a.create_time, '%Y-%m-%d') businessDate,
                       CAST(a.warehouse_id AS CHAR) warehouseId, a.remark remark
                """,
                "FROM wms_area a LEFT JOIN wms_warehouse w ON w.tenant_id = a.tenant_id AND w.warehouse_code = a.warehouse_code AND w.del_flag = '0'"
            );
            case "locations" -> new WmsResourceSql(
                "l", "CAST(l.location_id AS CHAR)", "l.location_code", "COALESCE(l.location_name, l.location_code)", "l.status",
                "l.warehouse_id", "l.warehouse_code", "l.area_id", "l.location_id", null, null, null, null, "l.create_time", "l.update_time DESC",
                """
                SELECT 'locations' resource, CAST(l.location_id AS CHAR) id, l.location_code code, COALESCE(l.location_name, l.location_code) name,
                       l.tenant_id tenantId, l.status status, l.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       l.area_code areaCode, a.area_name areaName, l.location_code locationCode, l.location_name locationName,
                       NULL materialCode, NULL materialName, NULL unitCode, NULL totalQty, NULL availableQty, NULL allocatedQty,
                       NULL frozenQty, NULL batchNo, NULL snCode, NULL sourceModule, NULL sourceBusinessNo, NULL supplierCode,
                       NULL supplierName, NULL customerCode, NULL customerName, DATE_FORMAT(l.create_time, '%Y-%m-%d') businessDate,
                       CAST(l.warehouse_id AS CHAR) warehouseId, CAST(l.area_id AS CHAR) areaId, l.remark remark
                """,
                "FROM wms_location l LEFT JOIN wms_warehouse w ON w.tenant_id = l.tenant_id AND w.warehouse_code = l.warehouse_code AND w.del_flag = '0' LEFT JOIN wms_area a ON a.tenant_id = l.tenant_id AND a.warehouse_code = l.warehouse_code AND a.area_code = l.area_code AND a.del_flag = '0'"
            );
            case "inventories" -> new WmsResourceSql(
                "i", "CAST(i.inventory_id AS CHAR)", "CAST(i.inventory_id AS CHAR)", "CONCAT(i.material_code, ' Balance')", "i.inventory_status",
                null, "i.warehouse_code", null, null, "i.material_code", null, null, null, "i.create_time", "i.update_time DESC",
                """
                SELECT 'inventories' resource, CAST(i.inventory_id AS CHAR) id, CAST(i.inventory_id AS CHAR) code, CONCAT(i.material_code, ' Balance') name,
                       i.tenant_id tenantId, i.inventory_status status, i.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       l.area_code areaCode, a.area_name areaName, i.location_code locationCode, l.location_name locationName,
                       i.material_code materialCode, NULL materialName, NULL unitCode, i.total_qty totalQty, i.available_qty availableQty,
                       i.allocated_qty allocatedQty, i.frozen_qty frozenQty, i.batch_no batchNo, NULL snCode, NULL sourceModule,
                       NULL sourceBusinessNo, NULL supplierCode, NULL supplierName, NULL customerCode, NULL customerName,
                       DATE_FORMAT(i.create_time, '%Y-%m-%d') businessDate, i.material_id materialId, i.remark remark
                """,
                "FROM wms_inventory i LEFT JOIN wms_warehouse w ON w.tenant_id = i.tenant_id AND w.warehouse_code = i.warehouse_code AND w.del_flag = '0' LEFT JOIN wms_location l ON l.tenant_id = i.tenant_id AND l.warehouse_code = i.warehouse_code AND l.location_code = i.location_code AND l.del_flag = '0' LEFT JOIN wms_area a ON a.tenant_id = l.tenant_id AND a.warehouse_code = l.warehouse_code AND a.area_code = l.area_code AND a.del_flag = '0'"
            );
            case "inventory-transactions" -> new WmsResourceSql(
                "t", "CAST(t.transaction_id AS CHAR)", "t.transaction_no", "t.transaction_type", null,
                null, "t.warehouse_code", null, null, "t.material_code", null, "t.business_type", "t.business_no", "t.operate_time", "t.operate_time DESC",
                """
                SELECT 'inventory-transactions' resource, CAST(t.transaction_id AS CHAR) id, t.transaction_no code, t.transaction_type name,
                       t.tenant_id tenantId, 'POSTED' status, t.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       l.area_code areaCode, a.area_name areaName, t.location_code locationCode, l.location_name locationName,
                       t.material_code materialCode, NULL materialName, NULL unitCode, t.qty totalQty, NULL availableQty,
                       NULL allocatedQty, NULL frozenQty, NULL batchNo, NULL snCode, t.business_type sourceModule,
                       t.business_no sourceBusinessNo, NULL supplierCode, NULL supplierName, NULL customerCode, NULL customerName,
                       DATE_FORMAT(t.operate_time, '%Y-%m-%d') businessDate, CAST(t.inventory_id AS CHAR) inventoryId, t.remark remark
                """,
                "FROM wms_inventory_transaction t LEFT JOIN wms_warehouse w ON w.tenant_id = t.tenant_id AND w.warehouse_code = t.warehouse_code AND w.del_flag = '0' LEFT JOIN wms_location l ON l.tenant_id = t.tenant_id AND l.warehouse_code = t.warehouse_code AND l.location_code = t.location_code AND l.del_flag = '0' LEFT JOIN wms_area a ON a.tenant_id = l.tenant_id AND a.warehouse_code = l.warehouse_code AND a.area_code = l.area_code AND a.del_flag = '0'"
            );
            case "sns" -> new WmsResourceSql(
                "s", "CAST(s.sn_id AS CHAR)", "s.sn_code", "s.sn_code", "s.sn_status",
                null, "s.warehouse_code", null, null, "s.material_code", null, null, null, "s.create_time", "s.update_time DESC",
                """
                SELECT 'sns' resource, CAST(s.sn_id AS CHAR) id, s.sn_code code, s.sn_code name, s.tenant_id tenantId,
                       s.sn_status status, s.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       l.area_code areaCode, a.area_name areaName, s.location_code locationCode, l.location_name locationName,
                       s.material_code materialCode, NULL materialName, NULL unitCode, 1 totalQty, 1 availableQty,
                       0 allocatedQty, 0 frozenQty, NULL batchNo, s.sn_code snCode, NULL sourceModule,
                       COALESCE(s.inbound_order_no, s.outbound_order_no) sourceBusinessNo, NULL supplierCode, NULL supplierName,
                       NULL customerCode, NULL customerName, DATE_FORMAT(s.create_time, '%Y-%m-%d') businessDate, s.remark remark
                """,
                "FROM wms_sn s LEFT JOIN wms_warehouse w ON w.tenant_id = s.tenant_id AND w.warehouse_code = s.warehouse_code AND w.del_flag = '0' LEFT JOIN wms_location l ON l.tenant_id = s.tenant_id AND l.warehouse_code = s.warehouse_code AND l.location_code = s.location_code AND l.del_flag = '0' LEFT JOIN wms_area a ON a.tenant_id = l.tenant_id AND a.warehouse_code = l.warehouse_code AND a.area_code = l.area_code AND a.del_flag = '0'"
            );
            case "inbound-orders" -> new WmsResourceSql(
                "io", "CAST(io.inbound_order_id AS CHAR)", "io.inbound_order_no", "io.inbound_type", "io.inbound_status",
                "io.warehouse_id", "io.warehouse_code", null, null, null, "io.supplier_code", "io.source_module", "io.source_business_no", "io.expected_arrival_time", "io.update_time DESC",
                """
                SELECT 'inbound-orders' resource, CAST(io.inbound_order_id AS CHAR) id, io.inbound_order_no code, io.inbound_type name,
                       io.tenant_id tenantId, io.inbound_status status, io.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       NULL areaCode, NULL areaName, NULL locationCode, NULL locationName, il.material_code materialCode,
                       il.material_name materialName, il.unit_code unitCode, il.planned_qty totalQty, NULL availableQty,
                       NULL allocatedQty, NULL frozenQty, NULL batchNo, NULL snCode, io.source_module sourceModule,
                       io.source_business_no sourceBusinessNo, io.supplier_code supplierCode, NULL supplierName,
                       NULL customerCode, NULL customerName, DATE_FORMAT(io.expected_arrival_time, '%Y-%m-%d') businessDate,
                       CAST(io.warehouse_id AS CHAR) warehouseId, io.supplier_id supplierId, io.remark remark
                """,
                "FROM wms_inbound_order io LEFT JOIN wms_warehouse w ON w.tenant_id = io.tenant_id AND w.warehouse_code = io.warehouse_code AND w.del_flag = '0' LEFT JOIN wms_inbound_order_line il ON il.tenant_id = io.tenant_id AND il.inbound_order_id = io.inbound_order_id AND il.del_flag = '0'"
            );
            case "outbound-orders" -> new WmsResourceSql(
                "oo", "CAST(oo.outbound_order_id AS CHAR)", "oo.outbound_order_no", "oo.outbound_type", "oo.outbound_status",
                "oo.warehouse_id", "oo.warehouse_code", null, null, null, null, "oo.source_module", "oo.source_business_no", "oo.plan_ship_time", "oo.update_time DESC",
                """
                SELECT 'outbound-orders' resource, CAST(oo.outbound_order_id AS CHAR) id, oo.outbound_order_no code, oo.outbound_type name,
                       oo.tenant_id tenantId, oo.outbound_status status, oo.warehouse_code warehouseCode, w.warehouse_name warehouseName,
                       NULL areaCode, NULL areaName, NULL locationCode, NULL locationName, ol.material_code materialCode,
                       ol.material_name materialName, ol.unit_code unitCode, ol.planned_qty totalQty, NULL availableQty,
                       ol.allocated_qty allocatedQty, NULL frozenQty, NULL batchNo, NULL snCode, oo.source_module sourceModule,
                       oo.source_business_no sourceBusinessNo, NULL supplierCode, NULL supplierName, oo.customer_code customerCode,
                       NULL customerName, DATE_FORMAT(oo.plan_ship_time, '%Y-%m-%d') businessDate,
                       CAST(oo.warehouse_id AS CHAR) warehouseId, oo.customer_id customerId, oo.remark remark
                """,
                "FROM wms_outbound_order oo LEFT JOIN wms_warehouse w ON w.tenant_id = oo.tenant_id AND w.warehouse_code = oo.warehouse_code AND w.del_flag = '0' LEFT JOIN wms_outbound_order_line ol ON ol.tenant_id = oo.tenant_id AND ol.outbound_order_id = oo.outbound_order_id AND ol.del_flag = '0'"
            );
            default -> throw new IllegalArgumentException("Unsupported WMS read resource: " + resource);
        };
    }

    private static boolean blank(String value) {
        return value == null || value.isBlank();
    }

    private record WmsResourceSql(
        String alias,
        String idColumn,
        String codeColumn,
        String nameColumn,
        String statusColumn,
        String warehouseIdColumn,
        String warehouseCodeColumn,
        String areaIdColumn,
        String locationIdColumn,
        String materialColumn,
        String supplierColumn,
        String customerColumn,
        String sourceNoColumn,
        String dateColumn,
        String orderBy,
        String selectClause,
        String fromClause
    ) {
    }
}
