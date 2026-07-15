package com.supplychain.saas.module.wms.vo;

public record WmsMdmReferenceVO(
    String referenceType,
    String referenceId,
    String referenceCode,
    String referenceName,
    String tenantId,
    String status,
    String source
) {
}
