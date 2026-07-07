package com.supplychain.saas.module.srm.vo;

public record DashboardAlertVO(
    String alertType,
    String severity,
    String title,
    String owner,
    String createdAt
) {
}
