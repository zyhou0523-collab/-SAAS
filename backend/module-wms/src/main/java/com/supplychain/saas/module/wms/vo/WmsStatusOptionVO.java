package com.supplychain.saas.module.wms.vo;

public record WmsStatusOptionVO(
    String resource,
    String statusCode,
    String statusName,
    String description
) {
}
