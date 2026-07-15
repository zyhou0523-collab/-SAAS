package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.vo.WmsMdmReferenceVO;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;

@Service
public class WmsMdmReferenceFacadeImpl implements WmsMdmReferenceFacade {

    private static final List<WmsMdmReferenceVO> REFERENCES = List.of(
        ref("plant", "P-A-01", "PLANT-A", "Tenant A Main Plant", "T10001", "ENABLED"),
        ref("storage-location", "SL-A-RAW", "SL-RAW", "Raw Material Storage", "T10001", "ENABLED"),
        ref("warehouse", "WH-A-RAW", "WH-A-RAW", "Raw Material Warehouse", "T10001", "ENABLED"),
        ref("warehouse", "WH-A-FG", "WH-A-FG", "Finished Goods Warehouse", "T10001", "ENABLED"),
        ref("area", "AREA-A-RCV", "RCV", "Receiving Area", "T10001", "ENABLED"),
        ref("area", "AREA-A-FG", "FG-A", "Finished Goods Area", "T10001", "ENABLED"),
        ref("location", "LOC-A-RCV-01", "RCV-01", "Receiving Dock 01", "T10001", "ENABLED"),
        ref("location", "LOC-A-FG-01", "FG-01", "Finished Goods Location 01", "T10001", "ENABLED"),
        ref("material", "MAT-A-1001", "RM-STEEL-01", "Steel Coil", "T10001", "ENABLED"),
        ref("material", "MAT-A-2001", "FG-PUMP-01", "Industrial Pump", "T10001", "ENABLED"),
        ref("supplier", "SUP-A-001", "SUP-ALPHA", "Alpha Metal Supplier", "T10001", "ENABLED"),
        ref("customer", "CUS-A-001", "CUS-BETA", "Beta Equipment Customer", "T10001", "ENABLED"),
        ref("storage-location", "SL-B-RAW", "SL-B-RAW", "Tenant B Raw Storage", "T10002", "ENABLED"),
        ref("warehouse", "WH-B-RAW", "WH-B-RAW", "Tenant B Raw Warehouse", "T10002", "ENABLED"),
        ref("area", "AREA-B-RCV", "B-RCV", "Tenant B Receiving Area", "T10002", "ENABLED"),
        ref("location", "LOC-B-RCV-01", "B-RCV-01", "Tenant B Receiving Dock 01", "T10002", "ENABLED"),
        ref("material", "MAT-B-1001", "RM-B-01", "Tenant B Material", "T10002", "ENABLED")
    );

    @Override
    public List<WmsMdmReferenceVO> options(String referenceType, String tenantId, String keyword) {
        String normalizedType = normalize(referenceType);
        String normalizedKeyword = normalize(keyword);
        return REFERENCES.stream()
            .filter(item -> tenantId == null || tenantId.isBlank() || tenantId.equalsIgnoreCase(item.tenantId()))
            .filter(item -> normalizedType.isBlank() || normalizedType.equals(normalize(item.referenceType())))
            .filter(item -> normalizedKeyword.isBlank()
                || normalize(item.referenceCode()).contains(normalizedKeyword)
                || normalize(item.referenceName()).contains(normalizedKeyword))
            .toList();
    }

    @Override
    public List<WmsMdmReferenceVO> referencesFor(String resource, String tenantId) {
        return switch (resource) {
            case "warehouses" -> options("plant", tenantId, null);
            case "areas" -> options("warehouse", tenantId, null);
            case "locations" -> options("area", tenantId, null);
            case "inventories", "inventory-transactions", "sns" -> options("material", tenantId, null);
            case "inbound-orders" -> options("supplier", tenantId, null);
            case "outbound-orders" -> options("customer", tenantId, null);
            default -> List.of();
        };
    }

    private static WmsMdmReferenceVO ref(String type, String id, String code, String name, String tenantId, String status) {
        return new WmsMdmReferenceVO(type, id, code, name, tenantId, status, "MDM_CONTRACT");
    }

    private static String normalize(String value) {
        return value == null ? "" : value.toLowerCase(Locale.ROOT).trim();
    }
}
