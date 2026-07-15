package com.supplychain.saas.module.wms.vo;

import java.util.Map;

public record WmsCommandResultVO(
    String resource,
    String action,
    String id,
    String code,
    String status,
    String message,
    Map<String, String> attributes
) {
}
