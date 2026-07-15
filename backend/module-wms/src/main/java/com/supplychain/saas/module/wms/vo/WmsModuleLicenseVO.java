package com.supplychain.saas.module.wms.vo;

import java.time.LocalDate;
import java.util.List;

public record WmsModuleLicenseVO(
    String tenantId,
    String moduleCode,
    String moduleName,
    Boolean enabled,
    LocalDate expireTime,
    String remark,
    List<WmsFeaturePermissionVO> features
) {
}
