package com.supplychain.saas.module.wms.dto;

public record WmsWarehouseUpsertRequest(
    String tenantId,
    String warehouseCode,
    String warehouseName,
    String warehouseType,
    String mdmWarehouseId,
    String plantCode,
    String storageLocation,
    String remark
) {
}
