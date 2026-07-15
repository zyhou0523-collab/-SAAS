package com.supplychain.saas.module.wms.dto;

public record WmsLocationUpsertRequest(
    String tenantId,
    String warehouseId,
    String warehouseCode,
    String areaId,
    String areaCode,
    String locationCode,
    String locationName,
    String locationType,
    String remark
) {
}
