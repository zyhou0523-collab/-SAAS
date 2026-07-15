package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.vo.WmsCommandResultVO;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

@Repository
@Profile("preview")
public class WmsPreviewBaseDataCommandRepository implements WmsBaseDataCommandRepository {

    private final Map<String, WmsWarehouseUpsertRequest> warehouses = new ConcurrentHashMap<>();
    private final Map<String, WmsAreaUpsertRequest> areas = new ConcurrentHashMap<>();
    private final Map<String, WmsLocationUpsertRequest> locations = new ConcurrentHashMap<>();

    @Override
    public WmsCommandResultVO createWarehouse(String tenantId, WmsWarehouseUpsertRequest request) {
        String key = key(tenantId, request.warehouseCode());
        if (warehouses.putIfAbsent(key, request) != null) {
            throw new IllegalStateException("warehouse_code already exists in this tenant: " + request.warehouseCode());
        }
        return result("warehouses", "create", request.warehouseCode(), request.warehouseCode(), "ENABLED", mode());
    }

    @Override
    public WmsCommandResultVO updateWarehouse(String tenantId, String id, WmsWarehouseUpsertRequest request) {
        String key = key(tenantId, id);
        if (!warehouses.containsKey(key)) {
            key = key(tenantId, request.warehouseCode());
        }
        warehouses.put(key, request);
        return result("warehouses", "update", id, request.warehouseCode(), "ENABLED", mode());
    }

    @Override
    public WmsCommandResultVO changeWarehouseStatus(String tenantId, String id, String status) {
        if ("DISABLED".equals(status) && hasEnabledChildArea(tenantId, id)) {
            throw new IllegalStateException("warehouse has enabled area/location and cannot be disabled: " + id);
        }
        return result("warehouses", statusAction(status), id, id, status, mode());
    }

    @Override
    public WmsCommandResultVO createArea(String tenantId, WmsAreaUpsertRequest request) {
        ensureWarehouse(request.warehouseCode());
        String key = key(tenantId, request.warehouseCode(), request.areaCode());
        if (areas.putIfAbsent(key, request) != null) {
            throw new IllegalStateException("area_code already exists in this tenant and warehouse: " + request.areaCode());
        }
        return result("areas", "create", request.areaCode(), request.areaCode(), "ENABLED", mode());
    }

    @Override
    public WmsCommandResultVO updateArea(String tenantId, String id, WmsAreaUpsertRequest request) {
        ensureWarehouse(request.warehouseCode());
        areas.put(key(tenantId, request.warehouseCode(), request.areaCode()), request);
        return result("areas", "update", id, request.areaCode(), "ENABLED", mode());
    }

    @Override
    public WmsCommandResultVO changeAreaStatus(String tenantId, String id, String status) {
        if ("DISABLED".equals(status) && hasEnabledChildLocation(tenantId, id)) {
            throw new IllegalStateException("area has enabled location and cannot be disabled: " + id);
        }
        return result("areas", statusAction(status), id, id, status, mode());
    }

    @Override
    public WmsCommandResultVO createLocation(String tenantId, WmsLocationUpsertRequest request) {
        ensureWarehouse(request.warehouseCode());
        ensureArea(request.areaCode());
        String key = key(tenantId, request.warehouseCode(), request.areaCode(), request.locationCode());
        if (locations.putIfAbsent(key, request) != null) {
            throw new IllegalStateException("location_code already exists in this tenant, warehouse and area: " + request.locationCode());
        }
        return result("locations", "create", request.locationCode(), request.locationCode(), "ENABLED", mode());
    }

    @Override
    public WmsCommandResultVO updateLocation(String tenantId, String id, WmsLocationUpsertRequest request) {
        ensureWarehouse(request.warehouseCode());
        ensureArea(request.areaCode());
        locations.put(key(tenantId, request.warehouseCode(), request.areaCode(), request.locationCode()), request);
        return result("locations", "update", id, request.locationCode(), "ENABLED", mode());
    }

    @Override
    public WmsCommandResultVO changeLocationStatus(String tenantId, String id, String status) {
        return result("locations", statusAction(status), id, id, status, mode());
    }

    @Override
    public String mode() {
        return "PREVIEW_MEMORY_COMMANDS";
    }

    private boolean hasEnabledChildArea(String tenantId, String warehouseCode) {
        return areas.keySet().stream().anyMatch(key -> key.startsWith(tenantId + ":" + warehouseCode + ":"));
    }

    private boolean hasEnabledChildLocation(String tenantId, String areaCode) {
        return locations.keySet().stream().anyMatch(key -> key.startsWith(tenantId + ":") && key.contains(":" + areaCode + ":"));
    }

    private static void ensureWarehouse(String warehouseCode) {
        if (blank(warehouseCode)) {
            throw new IllegalArgumentException("warehouseCode is required");
        }
    }

    private static void ensureArea(String areaCode) {
        if (blank(areaCode)) {
            throw new IllegalArgumentException("areaCode is required");
        }
    }

    private static WmsCommandResultVO result(String resource, String action, String id, String code, String status, String mode) {
        return new WmsCommandResultVO(resource, action, id, code, status, "Stage 6.5 command accepted without inventory mutation.", Map.of(
            "repositoryMode", mode,
            "inventoryMutation", "disabled"
        ));
    }

    private static String statusAction(String status) {
        return "DISABLED".equals(status) ? "disable" : "enable";
    }

    private static String key(String... values) {
        return String.join(":", values);
    }

    private static boolean blank(String value) {
        return value == null || value.isBlank();
    }
}
