package com.supplychain.saas.module.wms.integration.srm;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class SrmWmsAdapterContractService implements SrmToWmsAdapter, WmsToSrmAdapter {

    @Override
    public WmsInboundReferenceVO previewInboundDraft(SrmDeliveryNoticeToWmsInboundDraftDTO request) {
        List<String> materialCodes = request.lines() == null ? List.of() : request.lines().stream()
            .map(SrmDeliveryNoticeToWmsInboundDraftDTO.Line::materialCode)
            .filter(code -> code != null && !code.isBlank())
            .distinct()
            .toList();
        return new WmsInboundReferenceVO(
            request.tenantId(),
            "SRM",
            request.deliveryNoticeId(),
            request.deliveryNoticeNo(),
            "DRAFT-" + safeNo(request.deliveryNoticeNo()),
            "DRAFT_ONLY",
            request.warehouseCode(),
            request.supplierCode(),
            materialCodes,
            Map.of(
                "stage", "6.4",
                "writePolicy", "contract-preview-only",
                "srmMutation", "disabled",
                "wmsMutation", "disabled"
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
