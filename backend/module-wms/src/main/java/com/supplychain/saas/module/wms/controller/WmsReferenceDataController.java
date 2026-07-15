package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.service.WmsMdmReferenceFacade;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.module.wms.service.WmsReadModelService;
import com.supplychain.saas.module.wms.vo.WmsMdmReferenceVO;
import com.supplychain.saas.module.wms.vo.WmsStatusOptionVO;
import com.supplychain.saas.platform.common.api.ApiResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms/reference")
public class WmsReferenceDataController extends WmsBaseController {

    private final WmsMdmReferenceFacade mdmReferenceFacade;
    private final WmsReadModelService readModelService;

    public WmsReferenceDataController(
        WmsMdmReferenceFacade mdmReferenceFacade,
        WmsReadModelService readModelService,
        WmsModuleGuardService moduleGuardService
    ) {
        super(moduleGuardService);
        this.mdmReferenceFacade = mdmReferenceFacade;
        this.readModelService = readModelService;
    }

    @GetMapping("/options/{referenceType}")
    public ApiResult<List<WmsMdmReferenceVO>> options(
        @PathVariable String referenceType,
        @RequestParam(required = false) String keyword,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> mdmReferenceFacade.options(referenceType, tenantId, keyword));
    }

    @GetMapping("/status/{resource}")
    public ApiResult<List<WmsStatusOptionVO>> statusOptions(
        @PathVariable String resource,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> readModelService.statusOptions(resource));
    }
}
