package com.supplychain.saas.module.srm.vo;

public record SrmFeaturePermissionVO(
    String featureCode,
    String featureName,
    String packageTier,
    Boolean enabled,
    String limitation,
    String remark
) {
}
