package com.supplychain.saas.module.wms.vo;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public record WmsInboundDraftVO(
    String id,
    String inboundOrderNo,
    String tenantId,
    String inboundStatus,
    String sourceModule,
    String sourceBusinessId,
    String sourceBusinessNo,
    String supplierCode,
    String warehouseCode,
    String expectedArrivalDate,
    List<Line> lines,
    Map<String, String> attributes
) {

    public record Line(
        String lineId,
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
        String lineStatus
    ) {
    }
}
