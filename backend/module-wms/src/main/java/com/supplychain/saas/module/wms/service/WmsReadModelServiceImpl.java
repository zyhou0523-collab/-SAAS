package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.vo.WmsReadModelDetailVO;
import com.supplychain.saas.module.wms.vo.WmsReadModelRowVO;
import com.supplychain.saas.module.wms.vo.WmsStatusOptionVO;
import com.supplychain.saas.platform.common.api.PageResult;
import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class WmsReadModelServiceImpl implements WmsReadModelService {

    private final WmsMdmReferenceFacade mdmReferenceFacade;

    public WmsReadModelServiceImpl(WmsMdmReferenceFacade mdmReferenceFacade) {
        this.mdmReferenceFacade = mdmReferenceFacade;
    }

    @Override
    public PageResult<WmsReadModelRowVO> list(String resource, WmsPageQuery query) {
        List<WmsReadModelRowVO> filtered = rows().stream()
            .filter(row -> resource.equals(row.resource()))
            .filter(row -> query.tenantId() == null || query.tenantId().isBlank() || query.tenantId().equalsIgnoreCase(row.tenantId()))
            .filter(row -> matches(query.keyword(), row.code(), row.name(), row.materialCode(), row.materialName(), row.sourceBusinessNo()))
            .filter(row -> query.status() == null || query.status().isBlank() || query.status().equalsIgnoreCase(row.status()))
            .filter(row -> query.warehouseCode() == null || query.warehouseCode().isBlank() || query.warehouseCode().equalsIgnoreCase(row.warehouseCode()))
            .filter(row -> query.materialCode() == null || query.materialCode().isBlank() || query.materialCode().equalsIgnoreCase(row.materialCode()))
            .filter(row -> withinDate(row.businessDate(), query.dateFrom(), query.dateTo()))
            .toList();

        int pageNum = PageResult.normalizePageNum(query.pageNum());
        int pageSize = PageResult.normalizePageSize(query.pageSize());
        int from = Math.min(PageResult.offset(pageNum, pageSize), filtered.size());
        int to = Math.min(from + pageSize, filtered.size());
        return PageResult.of(filtered.subList(from, to), filtered.size(), pageNum, pageSize);
    }

    @Override
    public WmsReadModelDetailVO detail(String resource, String id, String tenantId) {
        WmsReadModelRowVO header = rows().stream()
            .filter(row -> resource.equals(row.resource()))
            .filter(row -> id.equalsIgnoreCase(row.id()) || id.equalsIgnoreCase(row.code()))
            .filter(row -> tenantId == null || tenantId.isBlank() || tenantId.equalsIgnoreCase(row.tenantId()))
            .findFirst()
            .orElse(empty(resource, id, tenantId));
        return new WmsReadModelDetailVO(
            header,
            List.of(),
            mdmReferenceFacade.referencesFor(resource, tenantId),
            Map.of(
                "stage", "6.3",
                "readOnly", "true",
                "tenantIsolation", "tenant_id",
                "businessMutation", "disabled"
            )
        );
    }

    @Override
    public List<WmsStatusOptionVO> statusOptions(String resource) {
        return switch (resource) {
            case "warehouses", "areas", "locations" -> List.of(status(resource, "ENABLED", "Enabled"), status(resource, "DISABLED", "Disabled"));
            case "inventories" -> List.of(status(resource, "QUALIFIED", "Qualified"), status(resource, "FROZEN", "Frozen"), status(resource, "BLOCKED", "Blocked"));
            case "inventory-transactions" -> List.of(status(resource, "POSTED", "Posted"), status(resource, "REVERSED", "Reversed"));
            case "sns" -> List.of(status(resource, "IN_STOCK", "In stock"), status(resource, "SHIPPED", "Shipped"), status(resource, "LOCKED", "Locked"));
            case "inbound-orders", "outbound-orders" -> List.of(status(resource, "CREATED", "Created"), status(resource, "RELEASED", "Released"), status(resource, "CLOSED", "Closed"));
            default -> List.of(status(resource, "RESERVED", "Reserved"));
        };
    }

    private List<WmsReadModelRowVO> rows() {
        return List.of(
            row("warehouses", "WH-A-RAW", "WH-A-RAW", "Raw Material Warehouse", "T10001", "ENABLED", "WH-A-RAW", "Raw Material Warehouse", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "2026-07-15", Map.of("plantCode", "PLANT-A", "storageLocation", "SL-RAW"), "MDM warehouse reference contract"),
            row("areas", "AREA-A-RCV", "RCV", "Receiving Area", "T10001", "ENABLED", "WH-A-RAW", "Raw Material Warehouse", "RCV", "Receiving Area", null, null, null, null, null, null, null, null, null, null, null, null, null, "2026-07-15", Map.of("warehouseCode", "WH-A-RAW"), "Area read model"),
            row("locations", "LOC-A-RCV-01", "RCV-01", "Receiving Dock 01", "T10001", "ENABLED", "WH-A-RAW", "Raw Material Warehouse", "RCV", "Receiving Area", "RCV-01", "Receiving Dock 01", null, null, null, null, null, null, null, null, null, null, null, "2026-07-15", Map.of("areaCode", "RCV"), "Location read model"),
            row("inventories", "INV-A-001", "INV-A-001", "Steel Coil Balance", "T10001", "QUALIFIED", "WH-A-RAW", "Raw Material Warehouse", "RCV", "Receiving Area", "RCV-01", "Receiving Dock 01", "RM-STEEL-01", "Steel Coil", "KG", bd("1200"), bd("1100"), bd("100"), bd("0"), "BATCH-202607", null, null, null, "2026-07-15", Map.of("materialId", "MAT-A-1001"), "Inventory read model only"),
            row("inventory-transactions", "TXN-A-001", "TXN-A-001", "Receipt ledger preview", "T10001", "POSTED", "WH-A-RAW", "Raw Material Warehouse", "RCV", "Receiving Area", "RCV-01", "Receiving Dock 01", "RM-STEEL-01", "Steel Coil", "KG", bd("100"), null, null, null, "BATCH-202607", null, "SRM", "DN-A-001", "2026-07-15", Map.of("materialId", "MAT-A-1001"), "Read-only ledger sample"),
            row("sns", "SN-A-0001", "SN-A-0001", "Pump serial trace", "T10001", "IN_STOCK", "WH-A-FG", "Finished Goods Warehouse", "FG-A", "Finished Goods Area", "FG-01", "Finished Goods Location 01", "FG-PUMP-01", "Industrial Pump", "EA", bd("1"), bd("1"), bd("0"), bd("0"), null, "SN-A-0001", null, null, "2026-07-15", Map.of("materialId", "MAT-A-2001"), "SN read model"),
            row("inbound-orders", "INB-A-001", "INB-A-001", "SRM delivery notice inbound preview", "T10001", "CREATED", "WH-A-RAW", "Raw Material Warehouse", null, null, null, null, "RM-STEEL-01", "Steel Coil", "KG", bd("100"), null, null, null, null, null, "SRM", "DN-A-001", "2026-07-15", Map.of("supplierCode", "SUP-ALPHA"), "SRM source reference only"),
            row("outbound-orders", "OUT-A-001", "OUT-A-001", "Customer shipment preview", "T10001", "CREATED", "WH-A-FG", "Finished Goods Warehouse", null, null, null, null, "FG-PUMP-01", "Industrial Pump", "EA", bd("5"), null, null, null, null, null, "OMS", "SO-A-001", "2026-07-16", Map.of("customerCode", "CUS-BETA"), "Outbound read model only"),
            row("warehouses", "WH-B-RAW", "WH-B-RAW", "Tenant B Raw Warehouse", "T10002", "ENABLED", "WH-B-RAW", "Tenant B Raw Warehouse", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "2026-07-15", Map.of("plantCode", "PLANT-B"), "WMS disabled tenant data is guarded before service access")
        );
    }

    private static WmsReadModelRowVO row(
        String resource, String id, String code, String name, String tenantId, String status,
        String warehouseCode, String warehouseName, String areaCode, String areaName, String locationCode, String locationName,
        String materialCode, String materialName, String unitCode, BigDecimal totalQty, BigDecimal availableQty,
        BigDecimal allocatedQty, BigDecimal frozenQty, String batchNo, String snCode, String sourceModule,
        String sourceBusinessNo, String businessDate, Map<String, String> mdmRefs, String remark
    ) {
        return new WmsReadModelRowVO(resource, id, code, name, tenantId, status, warehouseCode, warehouseName, areaCode, areaName,
            locationCode, locationName, materialCode, materialName, unitCode, totalQty, availableQty, allocatedQty, frozenQty,
            batchNo, snCode, sourceModule, sourceBusinessNo, "SUP-ALPHA".equals(mdmRefs.get("supplierCode")) ? "SUP-ALPHA" : null,
            "SUP-ALPHA".equals(mdmRefs.get("supplierCode")) ? "Alpha Metal Supplier" : null,
            "CUS-BETA".equals(mdmRefs.get("customerCode")) ? "CUS-BETA" : null,
            "CUS-BETA".equals(mdmRefs.get("customerCode")) ? "Beta Equipment Customer" : null,
            businessDate, mdmRefs, remark);
    }

    private static WmsReadModelRowVO empty(String resource, String id, String tenantId) {
        return row(resource, id, id, "No read model row found", tenantId, "NOT_FOUND", null, null, null, null, null, null, null, null,
            null, null, null, null, null, null, null, null, null, "N/A", Map.of(), "No data found for this tenant/resource/id.");
    }

    private static WmsStatusOptionVO status(String resource, String code, String name) {
        return new WmsStatusOptionVO(resource, code, name, "Stage 6.3 read-model status option.");
    }

    private static boolean matches(String keyword, String... values) {
        String normalizedKeyword = normalize(keyword);
        if (normalizedKeyword.isBlank()) {
            return true;
        }
        for (String value : values) {
            if (normalize(value).contains(normalizedKeyword)) {
                return true;
            }
        }
        return false;
    }

    private static boolean withinDate(String businessDate, String dateFrom, String dateTo) {
        if (businessDate == null || businessDate.isBlank() || "N/A".equals(businessDate)) {
            return true;
        }
        return (dateFrom == null || dateFrom.isBlank() || businessDate.compareTo(dateFrom) >= 0)
            && (dateTo == null || dateTo.isBlank() || businessDate.compareTo(dateTo) <= 0);
    }

    private static String normalize(String value) {
        return value == null ? "" : value.toLowerCase(Locale.ROOT).trim();
    }

    private static BigDecimal bd(String value) {
        return new BigDecimal(value);
    }
}
