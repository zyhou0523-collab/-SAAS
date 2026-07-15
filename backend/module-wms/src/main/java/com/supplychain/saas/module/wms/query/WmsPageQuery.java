package com.supplychain.saas.module.wms.query;

public record WmsPageQuery(
    String tenantId,
    String keyword,
    String status,
    String warehouseCode,
    String materialCode,
    String dateFrom,
    String dateTo,
    Integer pageNum,
    Integer pageSize
) {
}
