package com.supplychain.saas.module.wms.controller;

import com.supplychain.saas.module.wms.integration.srm.SrmDeliveryNoticeToWmsInboundDraftDTO;
import com.supplychain.saas.module.wms.integration.srm.SrmToWmsAdapter;
import com.supplychain.saas.module.wms.integration.srm.WmsInboundReferenceVO;
import com.supplychain.saas.module.wms.integration.srm.WmsReceiptReferenceVO;
import com.supplychain.saas.module.wms.integration.srm.WmsReceiptResultToSrmDTO;
import com.supplychain.saas.module.wms.integration.srm.WmsToSrmAdapter;
import com.supplychain.saas.module.wms.service.WmsModuleGuardService;
import com.supplychain.saas.platform.common.api.ApiResult;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wms/srm-adapter")
public class WmsSrmAdapterContractController extends WmsBaseController {

    private final SrmToWmsAdapter srmToWmsAdapter;
    private final WmsToSrmAdapter wmsToSrmAdapter;

    public WmsSrmAdapterContractController(
        SrmToWmsAdapter srmToWmsAdapter,
        WmsToSrmAdapter wmsToSrmAdapter,
        WmsModuleGuardService moduleGuardService
    ) {
        super(moduleGuardService);
        this.srmToWmsAdapter = srmToWmsAdapter;
        this.wmsToSrmAdapter = wmsToSrmAdapter;
    }

    @PostMapping("/inbound-drafts/preview")
    public ApiResult<WmsInboundReferenceVO> previewInboundDraft(
        @RequestBody SrmDeliveryNoticeToWmsInboundDraftDTO request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> srmToWmsAdapter.previewInboundDraft(request));
    }

    @PostMapping("/receipt-results/preview")
    public ApiResult<WmsReceiptReferenceVO> previewReceiptResult(
        @RequestBody WmsReceiptResultToSrmDTO request,
        @RequestHeader(value = "X-Tenant-Id", required = false) String tenantId,
        @RequestHeader(value = "X-Platform-Super-Admin", required = false) String platformSuperAdmin
    ) {
        return guarded(tenantId, platformSuperAdmin, () -> wmsToSrmAdapter.previewReceiptResult(request));
    }
}
