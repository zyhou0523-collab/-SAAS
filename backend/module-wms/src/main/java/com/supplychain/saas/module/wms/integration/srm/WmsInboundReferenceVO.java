package com.supplychain.saas.module.wms.integration.srm;

import java.util.List;
import java.util.Map;

public record WmsInboundReferenceVO(
    String tenantId,
    String sourceModule,
    String sourceBusinessId,
    String sourceBusinessNo,
    String inboundDraftNo,
    String inboundStatus,
    String warehouseCode,
    String supplierCode,
    List<String> materialCodes,
    Map<String, String> attributes
) {
}
