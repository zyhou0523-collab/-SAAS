package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.service.WmsContractService;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.module.wms.vo.WmsDashboardSummaryVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms/dashboard")
public class WmsDashboardController extends WmsBaseController {

    private final WmsContractService contractService;

    public WmsDashboardController(WmsContractService contractService, WmsModuleGuardService moduleGuardService) {
        super(moduleGuardService);
        this.contractService = contractService;
    }

    @GetMapping("/summary")
    public ApiResult<WmsDashboardSummaryVO> summary(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> contractService.dashboardSummary(tenantId));
    }
}
