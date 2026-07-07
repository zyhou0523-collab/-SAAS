package com.supplychain.saas.module.srm.vo;

import java.math.BigDecimal;

public record DashboardRecentOrderVO(
    String orderNo,
    String supplierName,
    BigDecimal amount,
    String status,
    String confirmStatus,
    String deliveryDate
) {
}
