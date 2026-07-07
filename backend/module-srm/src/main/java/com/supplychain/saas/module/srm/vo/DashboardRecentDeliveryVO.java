package com.supplychain.saas.module.srm.vo;

public record DashboardRecentDeliveryVO(
    String deliveryNo,
    String orderNo,
    String supplierName,
    String expectedArrivalTime,
    String status,
    String wmsSyncStatus
) {
}
