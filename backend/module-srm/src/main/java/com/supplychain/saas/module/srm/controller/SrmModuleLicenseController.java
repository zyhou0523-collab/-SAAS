package com.supplychain.saas.module.srm.controller;

import com.supplychain.saas.module.srm.service.SrmModuleLicenseService;
import com.supplychain.saas.module.srm.vo.SrmFeaturePermissionVO;
import com.supplychain.saas.module.srm.vo.SrmModuleLicenseVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/srm/module-license")
public class SrmModuleLicenseController {

    private final SrmModuleLicenseService moduleLicenseService;

    public SrmModuleLicenseController(SrmModuleLicenseService moduleLicenseService) {
        this.moduleLicenseService = moduleLicenseService;
    }

    @GetMapping("/current")
    public ApiResult<SrmModuleLicenseVO> current(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId
    ) {
        return ApiResult.ok(moduleLicenseService.current(tenantId));
    }

    @GetMapping("/features")
    public ApiResult<List<SrmFeaturePermissionVO>> features(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId
    ) {
        return ApiResult.ok(moduleLicenseService.features(tenantId));
    }
}
