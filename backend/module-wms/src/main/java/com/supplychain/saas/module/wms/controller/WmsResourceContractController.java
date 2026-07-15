package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.service.WmsContractService;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.module.wms.vo.WmsActionResultVO;
import com.supplychain.saas.module.wms.vo.WmsContractItemVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import com.supplychain.saas.platform.common.api.PageResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms")
public class WmsResourceContractController extends WmsBaseController {

    private final WmsContractService contractService;

    public WmsResourceContractController(WmsContractService contractService, WmsModuleGuardService moduleGuardService) {
        super(moduleGuardService);
        this.contractService = contractService;
    }

    @GetMapping("/{resource}")
    public ApiResult<PageResult<WmsContractItemVO>> list(
        @PathVariable String resource,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Integer pageNum,
        @RequestParam(required = false) Integer pageSize,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.list(resource, resourceName(resource), query(tenantId, keyword, status, pageNum, pageSize)));
    }

    @GetMapping("/{resource}/{id}")
    public ApiResult<WmsContractItemVO> detail(
        @PathVariable String resource,
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.detail(resource, resourceName(resource), id, tenantId));
    }

    @PostMapping("/{resource}/{id}/{action}")
    public ApiResult<WmsActionResultVO> action(
        @PathVariable String resource,
        @PathVariable String id,
        @PathVariable String action,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.action(resource + "/" + id, action));
    }

    @PostMapping("/{resource}/{action}")
    public ApiResult<WmsActionResultVO> collectionAction(
        @PathVariable String resource,
        @PathVariable String action,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.action(resource, action));
    }

    private String resourceName(String resource) {
        return switch (resource) {
            case "warehouses" -> "Warehouse master extension";
            case "areas" -> "Warehouse area extension";
            case "locations" -> "Warehouse location extension";
            case "inbound-orders" -> "Inbound arrival notice";
            case "receipts" -> "Receipt record";
            case "outbound-orders" -> "Outbound shipping order";
            case "allocations" -> "Inventory allocation";
            case "pick-tasks" -> "Picking task";
            case "shipments" -> "Shipment record";
            case "inventories" -> "Inventory balance";
            case "inventory-transactions" -> "Inventory transaction";
            case "sns" -> "SN trace";
            case "stocktakes" -> "Stocktake order";
            case "transfers" -> "Transfer order";
            default -> resource;
        };
    }
}
