package com.supplychain.saas.module.wms.vo;

public record WmsActionResultVO(
    String resource,
    String action,
    String status,
    String message
) {
}
