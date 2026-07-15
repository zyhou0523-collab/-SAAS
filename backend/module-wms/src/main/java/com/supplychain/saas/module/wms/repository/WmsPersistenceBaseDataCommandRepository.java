package com.supplychain.saas.module.wms.repository;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.mapper.WmsBaseDataCommandMapper;
import com.supplychain.saas.module.wms.vo.WmsCommandResultVO;
import java.util.Map;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Repository;

@Repository
@Profile({"dev", "test", "prod"})
public class WmsPersistenceBaseDataCommandRepository implements WmsBaseDataCommandRepository {

    private final WmsBaseDataCommandMapper mapper;

    public WmsPersistenceBaseDataCommandRepository(WmsBaseDataCommandMapper mapper) {
        this.mapper = mapper;
    }

    @Override
    public WmsCommandResultVO createWarehouse(String tenantId, WmsWarehouseUpsertRequest request) {
        mapper.insertWarehouse(tenantId, request);
        return result("warehouses", "create", request.warehouseCode(), request.warehouseCode(), "ENABLED");
    }

    @Override
    public WmsCommandResultVO updateWarehouse(String tenantId, String id, WmsWarehouseUpsertRequest request) {
        ensureAffected(mapper.updateWarehouse(tenantId, id, request), "warehouse not found for tenant: " + id);
        return result("warehouses", "update", id, request.warehouseCode(), "ENABLED");
    }

    @Override
    public WmsCommandResultVO changeWarehouseStatus(String tenantId, String id, String status) {
        if ("DISABLED".equals(status) && mapper.countEnabledAreas(tenantId, id) > 0) {
            throw new IllegalStateException("warehouse has enabled area/location and cannot be disabled: " + id);
        }
        ensureAffected(mapper.updateWarehouseStatus(tenantId, id, status), "warehouse not found for tenant: " + id);
        return result("warehouses", statusAction(status), id, id, status);
    }

    @Override
    public WmsCommandResultVO createArea(String tenantId, WmsAreaUpsertRequest request) {
        mapper.insertArea(tenantId, request);
        return result("areas", "create", request.areaCode(), request.areaCode(), "ENABLED");
    }

    @Override
    public WmsCommandResultVO updateArea(String tenantId, String id, WmsAreaUpsertRequest request) {
        ensureAffected(mapper.updateArea(tenantId, id, request), "area not found for tenant: " + id);
        return result("areas", "update", id, request.areaCode(), "ENABLED");
    }

    @Override
    public WmsCommandResultVO changeAreaStatus(String tenantId, String id, String status) {
        if ("DISABLED".equals(status) && mapper.countEnabledLocations(tenantId, id) > 0) {
            throw new IllegalStateException("area has enabled location and cannot be disabled: " + id);
        }
        ensureAffected(mapper.updateAreaStatus(tenantId, id, status), "area not found for tenant: " + id);
        return result("areas", statusAction(status), id, id, status);
    }

    @Override
    public WmsCommandResultVO createLocation(String tenantId, WmsLocationUpsertRequest request) {
        mapper.insertLocation(tenantId, request);
        return result("locations", "create", request.locationCode(), request.locationCode(), "ENABLED");
    }

    @Override
    public WmsCommandResultVO updateLocation(String tenantId, String id, WmsLocationUpsertRequest request) {
        ensureAffected(mapper.updateLocation(tenantId, id, request), "location not found for tenant: " + id);
        return result("locations", "update", id, request.locationCode(), "ENABLED");
    }

    @Override
    public WmsCommandResultVO changeLocationStatus(String tenantId, String id, String status) {
        ensureAffected(mapper.updateLocationStatus(tenantId, id, status), "location not found for tenant: " + id);
        return result("locations", statusAction(status), id, id, status);
    }

    @Override
    public String mode() {
        return "MYSQL_PERSISTENCE_COMMANDS";
    }

    private WmsCommandResultVO result(String resource, String action, String id, String code, String status) {
        return new WmsCommandResultVO(resource, action, id, code, status, "Stage 6.5 MySQL command accepted without inventory mutation.", Map.of(
            "repositoryMode", mode(),
            "inventoryMutation", "disabled"
        ));
    }

    private static void ensureAffected(int rows, String message) {
        if (rows < 1) {
            throw new IllegalStateException(message);
        }
    }

    private static String statusAction(String status) {
        return "DISABLED".equals(status) ? "disable" : "enable";
    }
}
