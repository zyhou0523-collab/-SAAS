package com.supplychain.saas.module.wms.integration.srm;

import java.math.BigDecimal;
import java.util.List;

public record SrmDeliveryNoticeToWmsInboundDraftDTO(
    String tenantId,
    String deliveryNoticeId,
    String deliveryNoticeNo,
    String supplierId,
    String supplierCode,
    String warehouseId,
    String warehouseCode,
    String expectedArrivalDate,
    List<Line> lines
) {

    public record Line(
        String sourceLineId,
        String materialId,
        String materialCode,
        String materialName,
        String unitCode,
        BigDecimal plannedQty
    ) {
    }
}
