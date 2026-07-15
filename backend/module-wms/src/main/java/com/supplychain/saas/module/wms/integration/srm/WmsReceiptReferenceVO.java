package com.supplychain.saas.module.wms.integration.srm;

import java.util.List;
import java.util.Map;

public record WmsReceiptReferenceVO(
    String tenantId,
    String sourceModule,
    String sourceBusinessId,
    String sourceBusinessNo,
    String receiptNo,
    String receiptStatus,
    List<String> materialCodes,
    Map<String, String> attributes
) {
}
