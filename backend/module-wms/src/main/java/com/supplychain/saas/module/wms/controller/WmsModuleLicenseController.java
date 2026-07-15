package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.service.WmsContractService;
import com.supplychain.saas.module.wms.vo.WmsFeaturePermissionVO;
import com.supplychain.saas.module.wms.vo.WmsModuleLicenseVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms/module-license")
public class WmsModuleLicenseController {

    private final WmsContractService contractService;

    public WmsModuleLicenseController(WmsContractService contractService) {
        this.contractService = contractService;
    }

    @GetMapping("/current")
    public ApiResult<WmsModuleLicenseVO> current(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId
    ) {
        return ApiResult.ok(contractService.moduleLicense(tenantId));
    }

    @GetMapping("/features")
    public ApiResult<List<WmsFeaturePermissionVO>> features(
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId
    ) {
        return ApiResult.ok(contractService.features(tenantId));
    }
}
