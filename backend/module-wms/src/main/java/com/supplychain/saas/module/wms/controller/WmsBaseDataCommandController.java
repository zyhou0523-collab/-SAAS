package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.dto.WmsAreaUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsLocationUpsertRequest;
import com.supplychain.saas.module.wms.dto.WmsWarehouseUpsertRequest;
import com.supplychain.saas.module.wms.service.WmsBaseDataCommandService;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.module.wms.vo.WmsCommandResultVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms")
public class WmsBaseDataCommandController extends WmsBaseController {

    private final WmsBaseDataCommandService commandService;

    public WmsBaseDataCommandController(WmsBaseDataCommandService commandService, WmsModuleGuardService moduleGuardService) {
        super(moduleGuardService);
        this.commandService = commandService;
    }

    @PostMapping("/warehouses")
    public ApiResult<WmsCommandResultVO> createWarehouse(
        @RequestBody WmsWarehouseUpsertRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.createWarehouse(tenantId, request));
    }

    @PutMapping("/warehouses/{id}")
    public ApiResult<WmsCommandResultVO> updateWarehouse(
        @PathVariable String id,
        @RequestBody WmsWarehouseUpsertRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.updateWarehouse(tenantId, id, request));
    }

    @PostMapping("/warehouses/{id}/enable")
    public ApiResult<WmsCommandResultVO> enableWarehouse(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.enableWarehouse(tenantId, id));
    }

    @PostMapping("/warehouses/{id}/disable")
    public ApiResult<WmsCommandResultVO> disableWarehouse(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.disableWarehouse(tenantId, id));
    }

    @PostMapping("/areas")
    public ApiResult<WmsCommandResultVO> createArea(
        @RequestBody WmsAreaUpsertRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.createArea(tenantId, request));
    }

    @PutMapping("/areas/{id}")
    public ApiResult<WmsCommandResultVO> updateArea(
        @PathVariable String id,
        @RequestBody WmsAreaUpsertRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.updateArea(tenantId, id, request));
    }

    @PostMapping("/areas/{id}/enable")
    public ApiResult<WmsCommandResultVO> enableArea(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.enableArea(tenantId, id));
    }

    @PostMapping("/areas/{id}/disable")
    public ApiResult<WmsCommandResultVO> disableArea(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.disableArea(tenantId, id));
    }

    @PostMapping("/locations")
    public ApiResult<WmsCommandResultVO> createLocation(
        @RequestBody WmsLocationUpsertRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.createLocation(tenantId, request));
    }

    @PutMapping("/locations/{id}")
    public ApiResult<WmsCommandResultVO> updateLocation(
        @PathVariable String id,
        @RequestBody WmsLocationUpsertRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.updateLocation(tenantId, id, request));
    }

    @PostMapping("/locations/{id}/enable")
    public ApiResult<WmsCommandResultVO> enableLocation(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.enableLocation(tenantId, id));
    }

    @PostMapping("/locations/{id}/disable")
    public ApiResult<WmsCommandResultVO> disableLocation(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> commandService.disableLocation(tenantId, id));
    }
}
