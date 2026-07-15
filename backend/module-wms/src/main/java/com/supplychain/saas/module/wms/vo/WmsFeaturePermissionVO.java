package com.supplychain.saas.module.wms.vo;

public record WmsFeaturePermissionVO(
    String featureCode,
    String featureName,
    String packageTier,
    Boolean enabled,
    String limitation,
    String remark
) {
}
