package com.supplychain.saas.module.srm.vo;

import java.util.List;

public record SupplierPortalDashboardVO(
    String tenantId,
    List<String> supplierIds,
    List<String> supplierNames,
    long pendingInquiryQuoteCount,
    long pendingOrderConfirmCount,
    long quotationCount,
    long deliveryNoticeCount,
    long fulfillmentResultCount,
    long reconciliationCount,
    long invoiceCount,
    long alertCount,
    List<SupplierPortalTodoVO> recentTodos,
    List<SupplierPortalTodoVO> recentActivities,
    List<SupplierPortalOrderVO> orderProgress,
    List<SupplierPortalReconciliationVO> reconciliationStatus
) {
}
