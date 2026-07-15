package com.supplychain.saas.module.wms.dto;

import java.math.BigDecimal;
import java.util.List;

public record WmsInboundDraftRequest(
    String tenantId,
    String inboundOrderNo,
    String sourceModule,
    String sourceSystem,
    String sourceBusinessId,
    String sourceBusinessNo,
    String supplierId,
    String supplierCode,
    String warehouseId,
    String warehouseCode,
    String inboundType,
    String expectedArrivalDate,
    List<Line> lines,
    String remark
) {

    public record Line(
        String sourceLineId,
        String materialId,
        String materialCode,
        String materialName,
        String unitCode,
        BigDecimal plannedQty,
        String warehouseCode,
        String areaCode,
        String locationCode,
        String plantCode,
        String storageLocation,
        String supplierCode,
        String remark
    ) {
    }
}
