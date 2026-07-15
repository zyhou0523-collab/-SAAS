package com.supplychain.saas.module.wms.dto;

public record WmsAreaUpsertRequest(
    String tenantId,
    String warehouseId,
    String warehouseCode,
    String areaCode,
    String areaName,
    String areaType,
    String remark
) {
}
