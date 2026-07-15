package com.supplychain.saas.module.wms.query;

public record WmsPageQuery(
    String tenantId,
    String keyword,
    String status,
    Integer pageNum,
    Integer pageSize
) {
}
