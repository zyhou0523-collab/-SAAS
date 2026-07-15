package com.supplychain.saas.module.wms.vo;

import java.util.List;

public record WmsDashboardSummaryVO(
    String tenantId,
    String moduleCode,
    String stage,
    Integer pendingInboundCount,
    Integer pendingOutboundCount,
    Integer inventoryWarningCount,
    Integer mobileTaskCount,
    List<String> boundaries
) {
}
