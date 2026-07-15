package com.supplychain.saas.module.wms.integration.srm;

import java.util.List;
import java.util.Map;
import com.supplychain.saas.module.wms.service.WmsInboundDraftService;
import com.supplychain.saas.module.wms.vo.WmsInboundDraftVO;
import org.springframework.stereotype.Service;

@Service
public class SrmWmsAdapterContractService implements SrmToWmsAdapter, WmsToSrmAdapter {

    private final WmsInboundDraftService inboundDraftService;

    public SrmWmsAdapterContractService(WmsInboundDraftService inboundDraftService) {
        this.inboundDraftService = inboundDraftService;
    }

    @Override
    public WmsInboundReferenceVO previewInboundDraft(SrmDeliveryNoticeToWmsInboundDraftDTO request) {
        WmsInboundDraftVO draft = inboundDraftService.previewCreateFromSrm(request.tenantId(), request);
        List<String> materialCodes = draft.lines().stream()
            .map(WmsInboundDraftVO.Line::materialCode)
            .distinct()
            .toList();
        return new WmsInboundReferenceVO(
            draft.tenantId(),
            "SRM",
            draft.sourceBusinessId(),
            draft.sourceBusinessNo(),
            draft.inboundOrderNo(),
            draft.inboundStatus(),
            draft.warehouseCode(),
            draft.supplierCode(),
            materialCodes,
            Map.of(
                "stage", "6.5",
                "writePolicy", "wms-inbound-draft-only",
                "srmMutation", "disabled",
                "inventoryMutation", "disabled",
                "repositoryMode", draft.attributes().getOrDefault("repositoryMode", "unknown")
            )
        );
    }

    @Override
    public WmsReceiptReferenceVO previewReceiptResult(WmsReceiptResultToSrmDTO request) {
        List<String> materialCodes = request.lines() == null ? List.of() : request.lines().stream()
            .map(WmsReceiptResultToSrmDTO.Line::materialCode)
            .filter(code -> code != null && !code.isBlank())
            .distinct()
            .toList();
        return new WmsReceiptReferenceVO(
            request.tenantId(),
            "WMS",
            request.sourceBusinessId(),
            request.sourceBusinessNo(),
            request.receiptNo(),
            request.receiptStatus(),
            materialCodes,
            Map.of(
                "stage", "6.4",
                "writePolicy", "contract-preview-only",
                "srmMutation", "disabled",
                "inventoryMutation", "disabled"
            )
        );
    }

    private static String safeNo(String value) {
        return value == null || value.isBlank() ? "SRM-DN" : value;
    }
}
