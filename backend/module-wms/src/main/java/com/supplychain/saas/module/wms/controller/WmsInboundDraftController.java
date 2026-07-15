package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.dto.WmsInboundDraftRequest;
import com.supplychain.saas.module.wms.integration.srm.SrmDeliveryNoticeToWmsInboundDraftDTO;
import com.supplychain.saas.module.wms.service.WmsInboundDraftService;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;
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
public class WmsInboundDraftController extends WmsBaseController {

    private final WmsInboundDraftService inboundDraftService;

    public WmsInboundDraftController(WmsInboundDraftService inboundDraftService, WmsModuleGuardService moduleGuardService) {
        super(moduleGuardService);
        this.inboundDraftService = inboundDraftService;
    }

    @PostMapping("/inbound-orders/drafts")
    public ApiResult<WmsInboundDraftVO> createDraft(
        @RequestBody WmsInboundDraftRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> inboundDraftService.createDraft(tenantId, request));
    }

    @PutMapping("/inbound-orders/{id}/draft")
    public ApiResult<WmsInboundDraftVO> updateDraft(
        @PathVariable String id,
        @RequestBody WmsInboundDraftRequest request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> inboundDraftService.updateDraft(tenantId, id, request));
    }

    @PostMapping("/inbound-orders/{id}/submit")
    public ApiResult<WmsInboundDraftVO> submit(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> inboundDraftService.submit(tenantId, id));
    }

    @PostMapping("/inbound-orders/{id}/cancel")
    public ApiResult<WmsInboundDraftVO> cancel(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> inboundDraftService.cancel(tenantId, id));
    }

    @PostMapping("/inbound-orders/{id}/close-contract")
    public ApiResult<WmsInboundDraftVO> closeContract(
        @PathVariable String id,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> inboundDraftService.closeContract(tenantId, id));
    }

    @PostMapping("/adapters/srm/delivery-notices/preview-create-inbound-draft")
    public ApiResult<WmsInboundDraftVO> previewCreateFromSrm(
        @RequestBody SrmDeliveryNoticeToWmsInboundDraftDTO request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guardedCommand(tenantId, platformSuperAdmin, () -> inboundDraftService.previewCreateFromSrm(tenantId, request));
    }
}
