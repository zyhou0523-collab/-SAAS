package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;

public record DashboardSummaryVO(
    String tenantId,
    int pendingOrderConfirmCount,
    int pendingInquiryQuoteCount,
    int pendingDeliveryOrderCount,
    int pendingWmsSyncCount,
    int pendingReconciliationCount,
    int abnormalReceiptCount,
    int supplierCount,
    BigDecimal monthlyPoAmount
) {
}
