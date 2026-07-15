package com.supplychain.saas.module.wms.query;

public record WmsPageQuery(
    String tenantId,
    String keyword,
    String status,
    String warehouseId,
    String warehouseCode,
    String areaId,
    String locationId,
    String materialCode,
    String supplierCode,
    String customerCode,
    String dateFrom,
    String dateTo,
    Integer pageNum,
    Integer pageSize
) {
}
