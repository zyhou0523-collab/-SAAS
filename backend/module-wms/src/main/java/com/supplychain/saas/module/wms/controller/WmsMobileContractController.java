package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.service.WmsContractService;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.module.wms.vo.WmsActionResultVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms/mobile")
public class WmsMobileContractController extends WmsBaseController {

    private final WmsContractService contractService;

    public WmsMobileContractController(WmsContractService contractService, WmsModuleGuardService moduleGuardService) {
        super(moduleGuardService);
        this.contractService = contractService;
    }

    @GetMapping("/tasks")
    public ApiResult<Map<String, Object>> tasks(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> Map.of(
            "tenantId", tenantId == null ? "" : tenantId,
            "stage", "Stage 6.2",
            "tasks", List.of()
        ));
    }

    @PostMapping("/scan-receive")
    public ApiResult<WmsActionResultVO> scanReceive(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.action("mobile", "scan-receive"));
    }

    @PostMapping("/scan-pick")
    public ApiResult<WmsActionResultVO> scanPick(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.action("mobile", "scan-pick"));
    }

    @PostMapping("/scan-ship")
    public ApiResult<WmsActionResultVO> scanShip(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.action("mobile", "scan-ship"));
    }
}
