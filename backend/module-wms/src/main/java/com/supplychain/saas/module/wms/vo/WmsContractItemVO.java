package com.supplychain.saas.module.wms.vo;

import java.util.List;

public record WmsContractItemVO(
    String resource,
    String resourceName,
    String apiPrefix,
    List<String> reservedActions,
    String tenantId,
    String status,
    String remark
) {
}
