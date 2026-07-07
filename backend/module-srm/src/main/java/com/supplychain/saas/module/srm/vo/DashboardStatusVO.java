package com.supplychain.saas.module.srm.vo;

public record DashboardStatusVO(
    String statusCode,
    String statusName,
    int count
) {
}
