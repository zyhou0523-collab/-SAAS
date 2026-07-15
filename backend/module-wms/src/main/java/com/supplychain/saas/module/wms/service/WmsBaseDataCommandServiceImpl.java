package com.supplychain.saas.module.wms.service;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.repository.WmsBaseDataCommandRepository;
import com.supplychain.saas.module.wms.vo.WmsCommandResultVO;
import org.springframework.stereotype.Service;

@Service
public class WmsBaseDataCommandServiceImpl implements WmsBaseDataCommandService {

    private final WmsBaseDataCommandRepository repository;

    public WmsBaseDataCommandServiceImpl(WmsBaseDataCommandRepository repository) {
        this.repository = repository;
    }

    @Override
    public WmsCommandResultVO createWarehouse(String tenantId, WmsWarehouseUpsertRequest request) {
        requireTenant(tenantId, request.tenantId());
        require(request.warehouseCode(), "warehouseCode");
        require(request.warehouseName(), "warehouseName");
        return repository.createWarehouse(tenantId, request);
    }

    @Override
    public WmsCommandResultVO updateWarehouse(String tenantId, String id, WmsWarehouseUpsertRequest request) {
        requireTenant(tenantId, request.tenantId());
        require(id, "warehouse id");
        require(request.warehouseCode(), "warehouseCode");
        return repository.updateWarehouse(tenantId, id, request);
    }

    @Override
    public WmsCommandResultVO enableWarehouse(String tenantId, String id) {
        return repository.changeWarehouseStatus(tenantId, id, "ENABLED");
    }

    @Override
    public WmsCommandResultVO disableWarehouse(String tenantId, String id) {
        return repository.changeWarehouseStatus(tenantId, id, "DISABLED");
    }

    @Override
    public WmsCommandResultVO createArea(String tenantId, WmsAreaUpsertRequest request) {
        requireTenant(tenantId, request.tenantId());
        require(request.warehouseCode(), "warehouseCode");
        require(request.areaCode(), "areaCode");
        require(request.areaName(), "areaName");
        return repository.createArea(tenantId, request);
    }

    @Override
    public WmsCommandResultVO updateArea(String tenantId, String id, WmsAreaUpsertRequest request) {
        requireTenant(tenantId, request.tenantId());
        require(id, "area id");
        require(request.warehouseCode(), "warehouseCode");
        require(request.areaCode(), "areaCode");
        return repository.updateArea(tenantId, id, request);
    }

    @Override
    public WmsCommandResultVO enableArea(String tenantId, String id) {
        return repository.changeAreaStatus(tenantId, id, "ENABLED");
    }

    @Override
    public WmsCommandResultVO disableArea(String tenantId, String id) {
        return repository.changeAreaStatus(tenantId, id, "DISABLED");
    }

    @Override
    public WmsCommandResultVO createLocation(String tenantId, WmsLocationUpsertRequest request) {
        requireTenant(tenantId, request.tenantId());
        require(request.warehouseCode(), "warehouseCode");
        require(request.areaCode(), "areaCode");
        require(request.locationCode(), "locationCode");
        return repository.createLocation(tenantId, request);
    }

    @Override
    public WmsCommandResultVO updateLocation(String tenantId, String id, WmsLocationUpsertRequest request) {
        requireTenant(tenantId, request.tenantId());
        require(id, "location id");
        require(request.warehouseCode(), "warehouseCode");
        require(request.areaCode(), "areaCode");
        require(request.locationCode(), "locationCode");
        return repository.updateLocation(tenantId, id, request);
    }

    @Override
    public WmsCommandResultVO enableLocation(String tenantId, String id) {
        return repository.changeLocationStatus(tenantId, id, "ENABLED");
    }

    @Override
    public WmsCommandResultVO disableLocation(String tenantId, String id) {
        return repository.changeLocationStatus(tenantId, id, "DISABLED");
    }

    static void requireTenant(String headerTenantId, String bodyTenantId) {
        require(headerTenantId, "X-Tenant-Id");
        if (bodyTenantId != null && !bodyTenantId.isBlank() && !headerTenantId.equals(bodyTenantId)) {
            throw new IllegalArgumentException("tenant_id mismatch between header and request body");
        }
    }

    static void require(String value, String field) {
        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(field + " is required");
        }
    }
}
