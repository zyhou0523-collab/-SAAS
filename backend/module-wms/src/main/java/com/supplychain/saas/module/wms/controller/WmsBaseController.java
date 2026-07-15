package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.query.WmsPageQuery;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.time.Instant;
import java.util.function.Supplier;
import org.springframework.web.bind.annotation.RequestHeader;

abstract class WmsBaseController {

    private final WmsModuleGuardService moduleGuardService;

    protected WmsBaseController(WmsModuleGuardService moduleGuardService) {
        this.moduleGuardService = moduleGuardService;
    }

    protected <T> ApiResult<T> guarded(String tenantId, String platformSuperAdmin, Supplier<T> supplier) {
        boolean superAdmin = "true".equalsIgnoreCase(platformSuperAdmin);
        if (!moduleGuardService.canAccess(tenantId, superAdmin)) {
            return new ApiResult<>(403, moduleGuardService.forbiddenMessage(tenantId), null, null, Instant.now().toString());
        }
        return ApiResult.ok(supplier.get());
    }

    protected <T> ApiResult<T> guardedCommand(String tenantId, String platformSuperAdmin, Supplier<T> supplier) {
        try {
            return guarded(tenantId, platformSuperAdmin, supplier);
        } catch (IllegalArgumentException ex) {
            return new ApiResult<>(400, ex.getMessage(), null, null, Instant.now().toString());
        } catch (IllegalStateException ex) {
            return new ApiResult<>(409, ex.getMessage(), null, null, Instant.now().toString());
        }
    }

    protected WmsPageQuery query(
        String tenantId,
        String keyword,
        String status,
        String warehouseId,
        String warehouseCode,
        String areaId,
        String locationId,
        String materialCode,
        String supplierCode,
        String customerCode,
        String dateFrom,
        String dateTo,
        Integer pageNum,
        Integer pageSize
    ) {
        return new WmsPageQuery(
            tenantId,
            keyword,
            status,
            warehouseId,
            warehouseCode,
            areaId,
            locationId,
            materialCode,
            supplierCode,
            customerCode,
            dateFrom,
            dateTo,
            pageNum,
            pageSize
        );
    }

    protected record WmsHeaders(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
    }
}
